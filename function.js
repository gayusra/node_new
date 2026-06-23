//Normal (Named) Function

function greet() {
  console.log("Hello from Node.js");
}

greet();

//Function with Parameters
function add(a, b) {
  return a + b;
}

console.log(add(5, 3));

//Arrow Function (Most Common in Node.js)
const greet = () => {
  console.log("Welcome to Node.js");
};

greet();
