/*
For loop – Number operations

Write a JavaScript program that:
1. Prints numbers from 1 to 20.
2. Prints only even numbers.
3. Calculates the sum of numbers from 1 to 20.
*/

let number = new Array(20);
for (let i = 0; i < 20; i++) {
    number[i] = i + 1;
}
let evenNumber = number.filter((num) => num % 2 === 0);
let sum = number.reduce((sum, num) => {
    return sum + num;
}, 0);

console.log(number);
console.log(evenNumber);
console.log(sum);

/*
1. Print the names of all students using map().
2. Find students who passed (marks greater than or equal to 40) using filter().
3. Calculate the total marks of all students using reduce().
4. Calculate the average marks.
5. Find the student who scored the highest marks.
 */
let students = [
    { name: "Rahul", marks: 85 },
    { name: "Aman", marks: 42 },
    { name: "Priya", marks: 95 },
    { name: "Karan", marks: 35 },
    { name: "Neha", marks: 72 }
];


let names = students.map((student) => student.name);
let passed = students.filter((student) => student.marks >= 40);
let total = students.reduce((sum, student) => {
    return sum + student.marks;
}, 0);
let avg = total / students.length;
let highest = students.reduce((max, student) => {
    return student.marks > max.marks ? student : max;
});
console.log("Names:", names);
console.log("Passed:", passed);
console.log("Total:", total);
console.log("Average:", avg);
console.log("Topper:", highest.name, highest.marks);


/*
1. Use map() to print all employee names.
2. Use filter() to find employees working in the IT department.
3. Use filter() to find employees whose salary is greater than ₹40,000.
4. Use map() to print employee names along with their city.
5. Use reduce() to calculate the total salary expenditure.
6. Find the employee receiving the highest salary.
*/

let employees = [
    {
        name: "Rahul",
        department: "IT",
        salary: 50000,
        address: {
            city: "Udaipur",
            state: "Rajasthan"
        }
    },
    {
        name: "Aman",
        department: "HR",
        salary: 35000,
        address: {
            city: "Jaipur",
            state: "Rajasthan"
        }
    },
    {
        name: "Priya",
        department: "IT",
        salary: 70000,
        address: {
            city: "Delhi",
            state: "Delhi"
        }
    },
    {
        name: "Neha",
        department: "Finance",
        salary: 45000,
        address: {
            city: "Mumbai",
            state: "Maharashtra"
        }
    }
];

let nameEmployees = employees.map((emp) => emp.name);

let IT = employees.filter((emp) => emp.department === "IT");

let Sal = employees.filter((emp) => emp.salary >= 40000);

let cityEmp = employees.map((emp) =>
    `${emp.name} - ${emp.address.city}`
);

let Total = employees.reduce((sum, emp) => {
    return sum + emp.salary;
}, 0);

let MaxSalary = employees.reduce((max, emp) => {
    return emp.salary > max.salary ? emp : max;
});

console.log(nameEmployees);
console.log(IT);
console.log(Sal);
console.log(cityEmp);
console.log(Total);
console.log(MaxSalary.name, MaxSalary.salary);




/*
Task 1 – for loop

Print all product names and their prices.

Task 2 – map()

Create a new array containing the total price of each product.

Formula:

total = price × quantity

Task 3 – filter()

Find products whose price is greater than ₹1,000.

Task 4 – reduce()

Calculate the complete shopping cart bill, considering quantities.

Task 5 – reduce()

Find the most expensive product based on its individual price.

Task 6 – if-else

If the total bill is greater than ₹50,000, apply a 10% discount.

Otherwise, no discount.
*/

let cart = [
    { name: "Laptop", price: 50000, quantity: 1 },
    { name: "Mouse", price: 500, quantity: 2 },
    { name: "Keyboard", price: 1500, quantity: 1 },
    { name: "Monitor", price: 12000, quantity: 2 },
    { name: "Headphones", price: 2000, quantity: 1 }
];
for (let i = 0; i < cart.length; i++) {
    console.log(cart[i].name + " - " + cart[i].price);
}
let newCart = cart.map((product) => {
    return product.price * product.quantity;
});
let prod = cart.filter((product) => product.price > 1000);
let res = newCart.reduce((sum, price) => {
    return sum + price;
}, 0);
let exp = cart.reduce((max, product) => {
    return product.price > max.price ? product : max;
});

let discount = 0;
if (res > 50000) {
    discount = res * 0.10;
}
let finalBill = res - discount;
console.log("Product totals:", newCart);
console.log("Products above 1000:", prod);
console.log("Total bill:", res);
console.log("Most expensive:", exp.name, exp.price);
console.log("Discount:", discount);
console.log("Final bill:", finalBill);