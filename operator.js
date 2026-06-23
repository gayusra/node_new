let a = 10;
let b = 3;

console.log(a + b); // 13
console.log(a - b); // 7
console.log(a * b); // 30
console.log(a / b); // 3.33
console.log(a % b); // 1


//Assignment Operators
let x = 10;
x += 5;
console.log(x); // 15


//comparsion operators
console.log(5 == "5");   // true
console.log(5 === "5"); // false
console.log(10 > 5);    // true

// logical Used for multiple conditions.
let age = 20;

console.log(age > 18 && age < 30); // true
console.log(age < 18 || age > 60); // false

//Ternary Operator
let marks = 75;

let result = marks >= 50 ? "Pass" : "Fail";
console.log(result); // Pass


//for...of Loop eg
const fruits = ["Apple", "Banana", "Mango"];

for (let fruit of fruits) {
  console.log(fruit);
}


//for...in Loop
const user = {
  name: "Arun",
  age: 25,
  city: "Chennai"
};

for (let key in user) {
  console.log(key + ":", user[key]);
}


//Real Node.js Example (Server-side Loop)
const users = ["Admin", "Editor", "Viewer"];

users.forEach((user) => {
  console.log(`Welcome ${user}`);
});
