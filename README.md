## HR Management System

## What is this project?

This is a **Human Resource (HR) Management System** - a web application that helps companies keep track of their employees and HR information. Think of it as a digital filing cabinet where you can store, view, and manage employee data all in one place.

## login the webbsite:
-- username: admin
--password:admin

## Who is this for?

This project is perfect for:
- **Beginners learning web development** - It combines front-end (HTML, CSS, JavaScript) and back-end (Node.js, MySQL) in one simple project
- **Small companies** - Need a simple system to manage employee information
- **Students** - Learning how web applications work

## What can you do with it?

- ✅ Add new employees to the system
- ✅ View employee information
- ✅ Update employee details
- ✅ Delete employee records
- ✅ Store everything in a database (MySQL)

## How is the project organized?

```
HR Management/
│
├── index.html          👈 The page you see in your browser (the interface)
├── style.css           👈 Makes the website look pretty (colors, fonts, layout)
├── app.js              👈 Makes the website interactive (what happens when you click buttons)
│
├── server.js           👈 The "brain" of the application (runs on your computer)
├── db.js               👈 Tells the server how to talk to the database
├── schema.sql          👈 Instructions for creating the database structure
└── package.json        👈 List of tools/libraries this project needs
```

### Simple Explanation of Each File:

| File | What it does |
|------|-------------|
| **index.html** | The main webpage - what you see and click on |
| **style.css** | Makes HTML look nice with colors, fonts, and spacing |
| **app.js** | Controls what happens when you interact with the page |
| **server.js** | The server that handles requests from the website |
| **db.js** | Manages the connection to your database |
| **schema.sql** | Creates the database structure (tables for storing data) |

## What do you need before starting?

Before you can run this project, make sure you have:

1. **Node.js** - A tool that lets you run JavaScript outside the browser
   - Download from: https://nodejs.org/
   
2. **MySQL** - A database to store employee information
   - Download from: https://www.mysql.com/downloads/

3. **A text editor** - To view/edit the code
   - VS Code is recommended: https://code.visualstudio.com/



## How to set up the project (Step by Step)

### Step 1: Download the project
Save this project folder to your computer

### Step 2: Open the folder in VS Code
- Open VS Code
- Click "File → Open Folder"
- Select the HR Management folder

### Step 3: Install dependencies
Open the terminal in VS Code (View → Terminal) and type:
```bash
npm install
```
This downloads all the tools the project needs

### Step 4: Create the database
1. Open MySQL on your computer
2. Copy and paste everything from `schema.sql` into MySQL
3. This creates the database structure

### Step 5: Update database credentials
1. Open `db.js`
2. Change the `username` and `password` to match your MySQL setup
3. Save the file

### Step 6: Start the server
In the VS Code terminal, type:
```bash
node server.js
```

You should see a message like: `Server running on http://localhost:3000`

### Step 7: Open the application
1. Open your web browser (Chrome, Firefox, etc.)
2. Go to: `http://localhost:3000`
3. Start using the HR Management System!

## Technologies Used (Beginner's Guide)

| Technology | What it does | In simple terms |
|------------|-------------|-----------------|
| **HTML** | Creates the structure of web pages | The skeleton of your website |
| **CSS** | Styles the website (colors, fonts, layout) | The skin and appearance of your website |
| **JavaScript** | Makes websites interactive | The brain that responds to clicks and actions |
| **Node.js** | Runs JavaScript on your computer (not browser) | A server that processes requests |
| **Express.js** | A tool that makes creating servers easier | Helper software for Node.js |
| **MySQL** | Stores data in a structured database | A filing cabinet for your data |

## Common Problems & Solutions

### Problem: "npm command not found"
**Solution:** Node.js is not installed. Download it from https://nodejs.org/

### Problem: "Cannot connect to database"
**Solution:** Make sure MySQL is running and your credentials in `db.js` are correct

### Problem: "Port 3000 is already in use"
**Solution:** Change the port number in `server.js` to something like 3001

## Learning Tips

1. **Start small** - Try to understand what each file does first
2. **Read the code** - Open each file and read the comments
3. **Experiment** - Change small things and see what happens
4. **Use the browser inspector** - Right-click on the page and select "Inspect" to see the HTML
5. **Read error messages** - They tell you what went wrong!

## Next Steps for Learning

Once you understand this project, try:
- Adding a "salary" field for employees
- Creating a login system
- Adding search functionality
- Building a report generation featurenode

## to run this website commandsin terminal

-1.Open your terminal (PowerShell or Command Prompt).
2.Navigate to your project directory using this command:
bash
cd "C:\Users\admin\Desktop\HR management"
3.Start the Node.js server using this command:
bash
node server.js
You should see a message saying:

Server is running on http://localhost:3000
✅ Successfully connected to the SQLite database.
Once you see that, you can open your web browser and go to http://localhost:3000 to view your application!