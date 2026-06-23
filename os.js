
//Example 1: Basic OS Information

const os = require('os');

console.log("OS Type:", os.type());
console.log("Platform:", os.platform());
console.log("Total Memory:", os.totalmem());
console.log("Free Memory:", os.freemem());
console.log("CPU Architecture:", os.arch());
console.log("Hostname:", os.hostname());

//Real-Time Mini Project Idea

console.log("System Running For:", os.uptime(), "seconds");
console.log("Number of CPUs:", os.cpus().length); 
