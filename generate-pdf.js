const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

// Create PDF document
const doc = new PDFDocument({
  margin: 50,
  size: 'A4'
});

// Pipe to a file
const filename = path.join(__dirname, 'HR_Database_Schema.pdf');
doc.pipe(fs.createWriteStream(filename));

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

console.log(`✅ PDF generated successfully: ${filename}`);

// Function to draw a table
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
