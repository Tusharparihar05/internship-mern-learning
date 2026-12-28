/*
Challenge 1 – Student Profile Generator
Concepts: Destructuring + Template Literals + Arrow Functions
Task: You are given a student object.
const student = {
    name: "Tushar",
    age: 22,
    course: "BTech CSE",
    city: "Udaipur"
};


Your tasks:
1. Use object destructuring to extract name, age, and course.
2. Create an arrow function called getProfile.
3. Return a sentence using template literals.
Expected output:
My name is Tushar. I am 22 years old and studying BTech CSE.


Bonus: Give city a default value of "Unknown" using destructuring.

*/


const student = {
    name: "Tushar",
    age: 22,
    course: "BTech CSE",
    city: "Udaipur"
};

const { name, age, course, city = "Unknown" } = student;

const getProfile = () => {
    return `My name is ${name}. I am ${age} years old and studying ${course}.`;
};

console.log(getProfile());
console.log(city);
