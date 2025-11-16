# Student Management System

A web-based Student Management System using **HTML**, **Bootstrap 5**, **jQuery**, and **AJAX**.  
This project allows you to fetch, display, update, and delete student records dynamically, along with statistics and country-based filtering.

---

## Features

1. **Load Students**
   - Fetches student data from `http://192.155.90.208/students.json`.
   - Populates country dropdown automatically.

2. **Filter Students**
   - Select a country to display only students from that country.

3. **Update Student**
   - Click **Update** in the table to load the student info into the form.
   - Update gender, country, or city.
   - Cities update dynamically when country changes.

4. **Delete Student**
   - Removes the selected student from the table and updates statistics.

5. **Statistics**
   - Shows total students, number of male/female students, and number of countries represented.

---

## Folder Structure

student-management/
│── index.html
│── script.js
│── style.css
│── students.json
│── README.md

yaml
Copy code

---

## How to Run

1. Open the project folder in **VS Code**.
2. Install the **Live Server** extension if not already installed.
3. Right-click `index.html` → **Open with Live Server**.
4. The project will open in your default browser.

---

## Technologies Used

- HTML5  
- CSS / Bootstrap 5  
- JavaScript  
- jQuery (for AJAX & DOM manipulation)

---

## Assignment Requirements Fulfilled

- AJAX used to fetch students.  
- Dynamic table and form updates.  
- Update and Delete functionality implemented.  
- Responsive layout using Bootstrap.  
- Country-based filtering implemented.  
- Dynamic statistics generation.

---

## GitHub Repository

[View the Project on GitHub](https://github.com/AbdulHaseeb6687/student-management)
