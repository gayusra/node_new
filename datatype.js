/* 1. Number

Used to store numbers (integer & decimal). */

let age = 25;
let price = 99.99;

console.log(age, price);

/* 2.String

Used to store text. */

let name = "Node.js";
let message = 'Welcome to Node';

console.log(name, message);

/* 3. Boolean

Stores true or false values. */

let isLoggedIn = true;
let hasPermission = false;

console.log(isLoggedIn);

/* 4. Undefined

A variable declared but not assigned a value. */

let result;
console.log(result);


/* 5. Null

Represents empty or no value intentionally. */

let data = null;
console.log(data);

/* Difference from undefined:

undefined → value not assigned

null → value intentionally empty */

/* 6. BigInt

Used for very large numbers. */

let bigNumber = 12345678901234567890n;
console.log(bigNumber);

//PRIMITIVE DATA TYPE

/* 1. Object

Stores data in key–value pairs. */

let user = {
  name: "Kavitha",
  age: 25,
  role: "Developer"
};

console.log(user.name);

/* 2. Array

Stores multiple values in one variable. */

let numbers = [1, 2, 3, 4, 5];
console.log(numbers[0]);

/* 3. Function

A block of reusable code. */
function greet() {
  console.log("Hello Node.js");
}

greet();

//typeof Operator
console.log(typeof 10);          // number
console.log(typeof "Node");      // string
console.log(typeof true);        // boolean
console.log(typeof {});          // object
console.log(typeof []);          // array
