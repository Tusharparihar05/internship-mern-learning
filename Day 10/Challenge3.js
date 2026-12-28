/* 

Challenge 3 – Employee Management System
Difficulty: Medium
 Final ES6+ challenge

Step 1. Create the folder structure
In VS Code, create a folder named EmployeeProject.

Inside it, create these three files:
EmployeeProject/
│
├── index.html
├── employee.js
└── main.js


Step 2. Work inside employee.js
This file will store employee information.

Write the following:
export const employee = {
    name: "Rahul",
    role: "Developer",
    salary: 40000
};


Understand:
- export makes the employee object available to other JS files.
- const declares the object.
- This is a named export.
Step 3. Work inside main.js
This is where your actual challenge begins.

You have to complete these tasks:
1. Import the employee object from employee.js.
2. Use object destructuring to extract name, role, and salary.
3. Create a new object called updatedEmployee using the spread operator.
4. Update the salary to 50000 without modifying the original employee object.
5. Create an arrow function called getEmployeeDetails.
6. Use template literals to display the employee details.
7. Return the result and print it using console.log().
Expected output:
Employee: Rahul
Role: Developer
Old Salary: 40000
Updated Salary: 50000


Step 4. Work inside index.html
Connect your JavaScript module:
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Employee Management</title>
</head>
<body>

    <h1>Employee Management System</h1>

    <script type="module" src="main.js"></script>
</body>
</html>


Open using VS Code Live Server and check the browser console.
Your task
I have given you employee.js and index.html.

You write main.js yourself.
*/