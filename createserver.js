
console.log("Hello Node.js");



/* const http = require('http'); */
import http from 'http'

const server = http.createServer((req, res) => {
  res.end("Hello from Node.js");
});

server.listen(2000);
