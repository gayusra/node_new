// Import the http module
const http = require('http');
const math = require('./mathcalc')

console.log(math.sub(4,1))


// Create the server
const server = http.createServer((req, res) => {
  // Set the response header
  res.writeHead(200,{'content-Type':'text/html'})
  res.write('<h1>hello </h1>')
  res.end()
});



// Make the server listen on the specified port
server.listen(5000, () => {
  console.log("server is running on the port 3000")
});