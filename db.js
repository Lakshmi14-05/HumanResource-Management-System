const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'hr_database.sqlite');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('❌ Failed to connect to the SQLite database.');
        console.error(`   Error details: ${err.message}`);
    } else {
        console.log('✅ Successfully connected to the SQLite database.');

        // Create table and insert initial data if it doesn't exist
        db.run(`CREATE TABLE IF NOT EXISTS employees (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            position TEXT NOT NULL,
            department TEXT NOT NULL,
            salary REAL NOT NULL,
            hire_date TEXT NOT NULL,
            status TEXT DEFAULT 'Active',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`, (err) => {
            if (err) console.error("Error creating table", err);
            else {
                // Check if empty, then seed
                db.get("SELECT COUNT(*) as count FROM employees", (err, row) => {
                    if (row && row.count === 0) {
                        const stmt = db.prepare(`INSERT INTO employees (name, position, department, salary, hire_date, status) VALUES (?, ?, ?, ?, ?, ?)`);
                        stmt.run('Jane Doe', 'Software Engineer', 'Engineering', 95000.00, '2023-01-15', 'Active');
                        stmt.run('John Smith', 'HR Manager', 'Human Resources', 85000.00, '2022-05-10', 'Active');
                        stmt.run('Alice Jones', 'Marketing Specialist', 'Marketing', 65000.00, '2023-08-20', 'Active');
                        stmt.finalize();
                        console.log('Database seeded with initial data.');
                    }
                });
            }
        });
    }
});

// Wrapper to use promises like mysql2
const query = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        if (sql.trim().toUpperCase().startsWith('SELECT')) {
            db.all(sql, params, (err, rows) => {
                if (err) reject(err);
                else resolve([rows]);
            });
        } else {
            db.run(sql, params, function (err) {
                if (err) reject(err);
                else {
                    resolve([{ insertId: this.lastID, affectedRows: this.changes }]);
                }
            });
        }
    });
};

module.exports = { query };
