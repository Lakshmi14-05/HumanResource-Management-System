CREATE DATABASE IF NOT EXISTS hr_db;
USE hr_db;

CREATE TABLE IF NOT EXISTS employees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    position VARCHAR(255) NOT NULL,
    department VARCHAR(255) NOT NULL,
    salary DECIMAL(10, 2) NOT NULL,
    hire_date DATE NOT NULL,
    status ENUM('Active', 'Inactive', 'On Leave') DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert some dummy data
INSERT INTO employees (name, position, department, salary, hire_date, status) VALUES
('Jane Doe', 'Software Engineer', 'Engineering', 95000.00, '2023-01-15', 'Active'),
('John Smith', 'HR Manager', 'Human Resources', 85000.00, '2022-05-10', 'Active'),
('Alice Jones', 'Marketing Specialist', 'Marketing', 65000.00, '2023-08-20', 'Active');
