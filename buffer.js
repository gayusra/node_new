//Create a Buffer

/* const buffer = Buffer.from("Hello");
console.log(buffer); */
 
//Convert Buffer Back to String
 const buffer2 = Buffer.from("Hello banu");
console.log(buffer2.toString());
 

//Create Empty Buffer
 /* const buffer = Buffer.alloc(10);
console.log(buffer);  */
//Creates 10 bytes memory filled with zeros.

//Buffer Size
const buffer = Buffer.from("Hello gayu");
console.log(buffer.length); 

//Real Example – Reading File
const fs = require("fs");

fs.readFile("test.txt", (err, data) => {
    if (err) throw err;
    console.log(data);           // Buffer
    console.log(data.toString()); // String
}); 


