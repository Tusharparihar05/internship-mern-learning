/* 
Challenge 2 – Shopping Cart Calculator
Difficulty: Medium
Concepts: Rest + Spread + Arrow Functions + let/const
You have two shopping carts:
const cart1 = [100, 200, 300];
const cart2 = [150, 250];


Your tasks:
1. Merge both carts using the spread operator.
2. Create an arrow function calculateTotal.
3. Use the rest parameter to accept multiple prices.
4. Calculate and return the total price.
5. Add another price of 500 without modifying the original carts.
Expected output:
Combined Cart: [100, 200, 300, 150, 250, 500]
Total Price: 1500
*/


const cart1 = [100, 200, 300];
const cart2 = [150, 250];

const cart3 = [...cart1, ...cart2];

const calculateTotal = (...prices) => {
    let sum = 0;

    prices.forEach((price) => {
        sum += price;
    });

    return sum;
};

const finalCart = [...cart3, 500];

console.log("Combined Cart:", finalCart);
console.log("Total Price:", calculateTotal(...finalCart));
