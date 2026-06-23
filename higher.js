//Example 1: Function as an Argument

function greet(name){
    return `helo ${name}`
}

function processUser(callback){
    console.log(callback('gayu'))
}

processUser(greet)

/* Explanation
greet() is passed as an argument.
processUser() receives another function.
Therefore, processUser() is a Higher Order Function. */

//Array Methods (Most Common HOFs)
let numbers = [1,2,3,4,5]

let doubled = numbers.map(function(num){
    return num *2
})

console.log(doubled)

//Here, map() is a Higher Order Function because it accepts another function.