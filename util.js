//util.format() --  Works like printf() in C.

const util = require('util');

const name = "Gayu";
const age = 22;

const message = util.format("My name is %s and I am %d years old", name, age);

console.log(message);


//Example 2: util.promisify()  -- It converts a callback function into a Promise.
//Without util.promisify()
/* const fs = require('fs');

fs.readFile('test.txt', 'utf8', (err, data) => {
    if (err) throw err;
    console.log(data);
}); */
 
//With util.promisify()
/* const fs = require('fs');
const util = require('util');

const readFilePromise = util.promisify(fs.readFile);

readFilePromise('test.txt', 'utf8')
    .then(data => console.log(data))
    .catch(err => console.log(err)); */

 //Now you can use async/await 
 const fs = require('fs');
const util = require('util');

const readFilePromise = util.promisify(fs.readFile);

async function readData() {
    try {
        const data = await readFilePromise('test.txt', 'utf8');
        console.log(data);
    } catch (error) {
        console.log(error);
    }
}
 

readData();  

