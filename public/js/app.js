// DOM Elements
const employeeTableBody = document.getElementById('employeeTableBody');
const searchInput = document.getElementById('searchInput');
const statusFilter = document.getElementById('statusFilter');

const employeeModal = document.getElementById('employeeModal');
const deleteModal = document.getElementById('deleteModal');
const employeeForm = document.getElementById('employeeForm');

const addEmployeeBtn = document.getElementById('addEmployeeBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const cancelBtn = document.getElementById('cancelBtn');

const loadingState = document.getElementById('loadingState');
const errorState = document.getElementById('errorState');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');

// Form Inputs
const empIdInput = document.getElementById('employeeId');
const nameInput = document.getElementById('name');
const positionInput = document.getElementById('position');
const departmentInput = document.getElementById('department');
const salaryInput = document.getElementById('salary');
const hireDateInput = document.getElementById('hire_date');
const statusInput = document.getElementById('status');

const API_URL = '/api/employees';

let employees = []; // Local cache
let currentDeleteId = null;

// --- Authentication Logic ---
const loginScreen = document.getElementById('loginScreen');
const appContainer = document.getElementById('appContainer');
const loginForm = document.getElementById('loginForm');
const loginError = document.getElementById('loginError');

if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('username').value;
        const pass = document.getElementById('password').value;

        if (user === 'admin' && pass === 'admin') {
            loginScreen.classList.add('fade-out');
            setTimeout(() => {
                loginScreen.classList.add('hidden');
                appContainer.classList.remove('hidden');
                fetchEmployees(); // Load data after login
            }, 300);
        } else {
            loginError.classList.remove('hidden');
        }
    });
}

const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        appContainer.classList.add('hidden');
        loginScreen.classList.remove('hidden', 'fade-out');
        document.getElementById('password').value = '';
    });
}

// --- Initialization ---
// We let the login form trigger fetchEmployees instead of DOMContentLoaded if login is active.
document.addEventListener('DOMContentLoaded', () => {
    if (!document.getElementById('loginScreen')) {
        fetchEmployees();
    }
});

// --- API Calls ---
async function fetchEmployees() {
    showLoading();
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('API Error');
        employees = await response.json();
        renderTable(employees);
        updateDashboardStats();
    } catch (error) {
        console.error('Error fetching employees:', error);
        employeeTableBody.innerHTML = '';
        loadingState.classList.add('hidden');
        errorState.classList.remove('hidden');
    }
}

async function saveEmployee(employeeData) {
    try {
        const url = employeeData.id ? `${API_URL}/${employeeData.id}` : API_URL;
        const method = employeeData.id ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(employeeData)
        });

        if (!response.ok) throw new Error('Failed to save');

        await fetchEmployees();
        closeModal();
        showToast(employeeData.id ? 'Employee updated successfully!' : 'Employee added successfully!');
    } catch (error) {
        console.error('Error saving:', error);
        alert('Failed to save employee data.');
    }
}

async function deleteEmployee(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error('Failed to delete');

        await fetchEmployees();
        closeDeleteModal();
        showToast('Employee removed successfully!');
    } catch (error) {
        console.error('Error deleting:', error);
        alert('Failed to delete employee.');
    }
}

// --- Render Logic ---
function renderTable(data) {
    loadingState.classList.add('hidden');
    errorState.classList.add('hidden');
    employeeTableBody.innerHTML = '';

    if (data.length === 0) {
        employeeTableBody.innerHTML = `<tr><td colspan="6" style="text-align: center; padding: 2rem; color: var(--secondary);">No employees found.</td></tr>`;
        return;
    }

    data.forEach(emp => {
        const tr = document.createElement('tr');

        // Format Currency
        const formatter = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0
        });

        // Format Date
        const d = new Date(emp.hire_date);
        const dateStr = !isNaN(d) ? d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : emp.hire_date;

        // Badge Class
        let badgeClass = 'active';
        if (emp.status === 'Inactive') badgeClass = 'inactive';
        if (emp.status === 'On Leave') badgeClass = 'on-leave';

        tr.innerHTML = `
            <td>
                <div class="user-cell">
                    <div class="avatar" style="width:32px;height:32px;font-size:0.75rem;">${getInitials(emp.name)}</div>
                    <div>
                        <p>${emp.name}</p>
                        <span>ID: #${emp.id.toString().padStart(4, '0')}</span>
                    </div>
                </div>
            </td>
            <td>
                <div class="role-cell">
                    <p>${emp.position}</p>
                    <span>${emp.department}</span>
                </div>
            </td>
            <td><span class="badge ${badgeClass}">${emp.status}</span></td>
            <td><strong>${formatter.format(emp.salary)}</strong></td>
            <td>${dateStr}</td>
            <td>
                <div class="action-btns">
                    <button class="action-btn edit-btn" onclick="openEditModal(${emp.id})"><i class="fa-solid fa-pen"></i></button>
                    <button class="action-btn del-btn" onclick="openDeleteModal(${emp.id}, '${emp.name}')"><i class="fa-solid fa-trash-can"></i></button>
                </div>
            </td>
        `;
        employeeTableBody.appendChild(tr);
    });
}

function updateDashboardStats() {
    const total = employees.length;
    const active = employees.filter(e => e.status === 'Active').length;

    // Get unique departments
    const dpts = new Set(employees.map(e => e.department));

    document.getElementById('totalEmployees').textContent = total;
    document.getElementById('activeStaff').textContent = active;
    document.getElementById('totalDepartments').textContent = dpts.size;
}

// --- Filtering & Searching ---
function filterData() {
    const term = searchInput.value.toLowerCase();
    const status = statusFilter.value;

    const filtered = employees.filter(emp => {
        const matchesSearch = emp.name.toLowerCase().includes(term) ||
            emp.position.toLowerCase().includes(term) ||
            emp.department.toLowerCase().includes(term);
        const matchesStatus = status === '' || emp.status === status;

        return matchesSearch && matchesStatus;
    });

    renderTable(filtered);
}

searchInput.addEventListener('input', filterData);
statusFilter.addEventListener('change', filterData);

// --- Modals & UI Interactions ---

function openModal(isEdit = false) {
    document.getElementById('modalTitle').textContent = isEdit ? 'Edit Employee' : 'Add New Employee';
    employeeModal.classList.add('show');
}

function closeModal() {
    employeeModal.classList.remove('show');
    setTimeout(() => employeeForm.reset(), 300); // reset after animation
}

window.openEditModal = function (id) {
    const emp = employees.find(e => e.id === id);
    if (!emp) return;

    empIdInput.value = emp.id;
    nameInput.value = emp.name;
    positionInput.value = emp.position;
    departmentInput.value = emp.department;
    salaryInput.value = emp.salary;

    // Format date for input type=date (YYYY-MM-DD)
    if (emp.hire_date) {
        const d = new Date(emp.hire_date);
        if (!isNaN(d)) {
            hireDateInput.value = d.toISOString().split('T')[0];
        }
    }

    statusInput.value = emp.status;
    openModal(true);
}

window.openDeleteModal = function (id, name) {
    currentDeleteId = id;
    document.getElementById('deleteEmpName').textContent = name;
    deleteModal.classList.add('show');
}

function closeDeleteModal() {
    deleteModal.classList.remove('show');
    currentDeleteId = null;
}

// Event Listeners for Modals
addEmployeeBtn.addEventListener('click', () => {
    empIdInput.value = ''; // Ensure it's empty for new creation
    employeeForm.reset();
    openModal(false);
});

// Download Schema PDF
const downloadSchemaBtn = document.getElementById('downloadSchemaBtn');
if (downloadSchemaBtn) {
    downloadSchemaBtn.addEventListener('click', () => {
        window.location.href = '/api/download-schema-pdf';
    });
}

closeModalBtn.addEventListener('click', closeModal);
cancelBtn.addEventListener('click', closeModal);
document.getElementById('cancelDeleteBtn').addEventListener('click', closeDeleteModal);

document.getElementById('confirmDeleteBtn').addEventListener('click', () => {
    if (currentDeleteId) deleteEmployee(currentDeleteId);
});

// Form Submission
employeeForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const payload = {
        name: nameInput.value,
        position: positionInput.value,
        department: departmentInput.value,
        salary: Number(salaryInput.value),
        hire_date: hireDateInput.value,
        status: statusInput.value
    };

    if (empIdInput.value) {
        payload.id = Number(empIdInput.value);
    }

    saveEmployee(payload);
});


// --- Utilities ---
function showLoading() {
    employeeTableBody.innerHTML = '';
    loadingState.classList.remove('hidden');
    errorState.classList.add('hidden');
}

function showToast(msg) {
    toastMessage.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function getInitials(name) {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
}

// --- Navigation Logic ---
const navItems = document.querySelectorAll('.nav-item');
const sections = {
    dashboard: [document.querySelector('.stats-grid'), document.querySelector('.table-section:not(#attendanceSection):not(#reportsSection)')],
    employees: [document.querySelector('.table-section:not(#attendanceSection):not(#reportsSection)')], // Just the table
    attendance: [document.getElementById('attendanceSection')],
    reports: [document.getElementById('reportsSection')]
};

function mockAttendanceData() {
    const tbody = document.getElementById('attendanceTableBody');
    if (!tbody || employees.length === 0) return;

    tbody.innerHTML = '';

    employees.forEach((emp, index) => {
        const statuses = ['On-Time', 'Late', 'Absent', 'On-Time', 'On-Time'];
        const randomStatus = statuses[index % statuses.length];

        let badgeClass = 'active';
        if (randomStatus === 'Late') badgeClass = 'on-leave';
        if (randomStatus === 'Absent') badgeClass = 'inactive';

        const inTime = randomStatus === 'Absent' ? '--:--' : (randomStatus === 'Late' ? '09:15 AM' : '08:50 AM');
        const outTime = randomStatus === 'Absent' ? '--:--' : '05:00 PM';

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div class="user-cell">
                    <div class="avatar" style="width:32px;height:32px;font-size:0.75rem;">${getInitials(emp.name)}</div>
                    <div><p>${emp.name}</p></div>
                </div>
            </td>
            <td>${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
            <td><strong>${inTime}</strong></td>
            <td><strong>${outTime}</strong></td>
            <td><span class="badge ${badgeClass}">${randomStatus}</span></td>
        `;
        tbody.appendChild(tr);
    });
}

navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();

        // Update active class
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');

        // Target section
        const target = item.getAttribute('data-target');

        // Hide all sections first
        document.querySelector('.stats-grid').classList.add('hidden');
        document.querySelectorAll('.table-section').forEach(sec => sec.classList.add('hidden'));

        // Show target sections
        if (sections[target]) {
            sections[target].forEach(sec => {
                if (sec) sec.classList.remove('hidden');
            });

            if (target === 'attendance') {
                mockAttendanceData();
            }
        }
    });
});
