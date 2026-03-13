const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// --- API Endpoints ---

// Get all employees
app.get('/api/employees', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM employees ORDER BY created_at DESC');
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch employees' });
    }
});

// Get a single employee
app.get('/api/employees/:id', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM employees WHERE id = ?', [req.params.id]);
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Employee not found' });
        }
        res.json(rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch employee' });
    }
});

// Create a new employee
app.post('/api/employees', async (req, res) => {
    try {
        const { name, position, department, salary, hire_date, status } = req.body;
        const [result] = await db.query(
            'INSERT INTO employees (name, position, department, salary, hire_date, status) VALUES (?, ?, ?, ?, ?, ?)',
            [name, position, department, salary, hire_date, status || 'Active']
        );
        res.status(201).json({ id: result.insertId, ...req.body });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to create employee' });
    }
});

// Update an employee
app.put('/api/employees/:id', async (req, res) => {
    try {
        const { name, position, department, salary, hire_date, status } = req.body;
        const [result] = await db.query(
            'UPDATE employees SET name=?, position=?, department=?, salary=?, hire_date=?, status=? WHERE id=?',
            [name, position, department, salary, hire_date, status, req.params.id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Employee not found' });
        }
        res.json({ message: 'Employee updated successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to update employee' });
    }
});

// Delete an employee
app.delete('/api/employees/:id', async (req, res) => {
    try {
        const [result] = await db.query('DELETE FROM employees WHERE id = ?', [req.params.id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Employee not found' });
        }
        res.json({ message: 'Employee deleted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to delete employee' });
    }
});

// Download database schema as PDF
app.get('/api/download-schema-pdf', (req, res) => {
    const PDFDocument = require('pdfkit');
    
    // Create PDF document
    const doc = new PDFDocument({
        margin: 50,
        size: 'A4'
    });

    // Set response headers for PDF download
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="HR_Database_Schema.pdf"');

    // Pipe document to response
    doc.pipe(res);

    // Add title
    doc.fontSize(24)
       .font('Helvetica-Bold')
       .text('HR Management System', { align: 'center' })
       .moveDown(0.5);

    doc.fontSize(14)
       .text('Database Schema Documentation', { align: 'center' })
       .moveDown(1);

    // Add date
    doc.fontSize(10)
       .text(`Generated on: ${new Date().toLocaleDateString()}`, { align: 'center' })
       .moveDown(1);

    // Add table title
    doc.fontSize(14)
       .font('Helvetica-Bold')
       .text('Employees Table Structure', { align: 'left' })
       .moveDown(0.5);

    // Table data
    const tableData = [
        ['Field Name', 'Data Type', 'Description'],
        ['id', 'INT AUTO_INCREMENT PRIMARY KEY', 'Unique identifier for each employee'],
        ['name', 'VARCHAR(255) NOT NULL', 'Full name of the employee'],
        ['position', 'VARCHAR(255) NOT NULL', 'Job position/title'],
        ['department', 'VARCHAR(255) NOT NULL', 'Department name'],
        ['salary', 'DECIMAL(10, 2) NOT NULL', 'Annual salary amount'],
        ['hire_date', 'DATE NOT NULL', 'Date when employee was hired'],
        ['status', "ENUM('Active', 'Inactive', 'On Leave')", 'Current employment status'],
        ['created_at', 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP', 'Record creation timestamp']
    ];

    // Draw table
    drawTable(doc, tableData);

    doc.moveDown(1);

    // Sample data section
    doc.fontSize(14)
       .font('Helvetica-Bold')
       .text('Sample Employee Records', { align: 'left' })
       .moveDown(0.5);

    const sampleData = [
        ['Name', 'Position', 'Department', 'Salary', 'Status'],
        ['Jane Doe', 'Software Engineer', 'Engineering', '$95,000', 'Active'],
        ['John Smith', 'HR Manager', 'Human Resources', '$85,000', 'Active'],
        ['Alice Jones', 'Marketing Specialist', 'Marketing', '$65,000', 'Active']
    ];

    drawTable(doc, sampleData);

    doc.moveDown(1);

    // Add footer
    doc.fontSize(10)
       .text('This is an automatically generated document from the HR Management System', 
             { align: 'center', color: '#666666' });

    // Finalize PDF
    doc.end();
});

// Helper function to draw a table in PDF
function drawTable(doc, data) {
    const startX = 50;
    const startY = doc.y;
    const col1Width = 120;
    const col2Width = 130;
    const col3Width = 190;
    const rowHeight = 40;

    // Draw table header with background
    doc.fillColor('#4a5568')
       .rect(startX, startY, col1Width + col2Width + col3Width, rowHeight)
       .fill();

    // Header text
    doc.fillColor('#ffffff')
       .font('Helvetica-Bold')
       .fontSize(10);

    doc.text(data[0][0], startX + 5, startY + 12, { width: col1Width - 10, height: rowHeight - 24 });
    doc.text(data[0][1], startX + col1Width + 5, startY + 12, { width: col2Width - 10, height: rowHeight - 24 });
    doc.text(data[0][2], startX + col1Width + col2Width + 5, startY + 12, { width: col3Width - 10, height: rowHeight - 24 });

    // Draw rows
    doc.fillColor('#000000')
       .font('Helvetica')
       .fontSize(9);

    let currentY = startY + rowHeight;

    for (let i = 1; i < data.length; i++) {
        const row = data[i];
        const isAlternate = i % 2 === 0;

        // Row background
        if (isAlternate) {
            doc.fillColor('#f7fafc')
               .rect(startX, currentY, col1Width + col2Width + col3Width, rowHeight)
               .fill();
        } else {
            doc.fillColor('#ffffff')
               .rect(startX, currentY, col1Width + col2Width + col3Width, rowHeight)
               .stroke();
        }

        // Row borders
        doc.strokeColor('#d2d6dc')
           .lineWidth(0.5)
           .rect(startX, currentY, col1Width + col2Width + col3Width, rowHeight)
           .stroke();

        // Row text
        doc.fillColor('#000000');
        doc.text(row[0], startX + 5, currentY + 5, { width: col1Width - 10, height: rowHeight - 10 });
        doc.text(row[1], startX + col1Width + 5, currentY + 5, { width: col2Width - 10, height: rowHeight - 10 });
        doc.text(row[2], startX + col1Width + col2Width + 5, currentY + 5, { width: col3Width - 10, height: rowHeight - 10 });

        currentY += rowHeight;
    }

    // Move down after table
    doc.y = currentY;
}

// Catch-all route to serve the frontend for standard routes
app.use((req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
