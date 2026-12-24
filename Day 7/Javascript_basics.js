let studentName = "Tushar";
let age = 21;
const college = "JKLU";
const isEnrolled = true;

console.log("Student Name:", studentName);
console.log("Age:", age);
console.log("College:", college);
console.log("Is Enrolled:", isEnrolled);


const calculate1 = (a,b) => 
{
    return a+b;
}


let result = calculate1(10,20);
console.log(result);


const calculate = (a, b) => {
    const addition = a + b;
    const subtraction = a - b;
    const multiplication = a * b;
    const division = a / b;

    return {
        addition: addition,
        subtraction: subtraction,
        multiplication: multiplication,
        division: division
    };
};
let result1 = calculate(20, 10);
console.log("Addition:", result1.addition);
console.log("Subtraction:", result1.subtraction);
console.log("Multiplication:", result1.multiplication);
console.log("Division:", result1.division);

/* 
Marks	Grade
90 or above	A
75–89	B
60–74	C
40–59	D
Below 40	Fail

*/

let marks = 82;
let grade;

if (marks >= 90) {
    grade = "A";
}
else if (marks >= 75) {
    grade = "B";
}
else if (marks >= 60) {
    grade = "C";
}
else if (marks >= 40) {
    grade = "D";
}
else {
    grade = "Fail";
}

console.log("Grade:", grade);


/* 
Login Validation
Final challenge
Given:
let username = "admin";
let password = "12345";


Create a function login(username, password).

Requirements:
1. Check whether username is "admin".
2. Check whether password is "12345".
3. If both are correct, print "Login Successful".
4. Otherwise, print "Invalid Credentials".
Test these three cases:
Username	Password	Expected
admin	12345	Login Successful
admin	11111	Invalid Credentials
tushar	12345	Invalid Credentials
Hint: Use the logical AND operator (&&) to check both conditions together.

*/

const login = (username, password) => {

    if (username === "admin" && password === "12345") {
        console.log("Login Successful");
    }
    else {
        console.log("Invalid Credentials");
    }

};


login("admin", "12345");
login("admin", "11111");
login("tushar", "12345");