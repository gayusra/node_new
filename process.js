//1. Basic Example
//console.log(process);

//2. Get Command Line Arguments
// app.js
//console.log(process.argv); 

//Get Current Working Directory
 console.log(process.cwd()); 

//Process Events Example
process.on("exit", (code) => {
  console.log("Process exiting with code:", code);
});

console.log("Program running..."); 

//Handle Uncaught Errors
process.on("uncaughtException", (err) => {
  console.log("Error caught:", err.message);
}); 

throw new Error("Something went wrong!"); 

