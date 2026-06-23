/* const math  = require('./math') */

/* import math from './math.js'
import http from 'http' */

const http = require('http')

console.log('hello this is node.js')


/* const server = http.createServer((req,res)=>{
    res.writeHead(200,{'content-type': 'text/html'})
    res.write('<h1>welcome node.js</h1>')
    res.end()
})


server.listen(8080,()=>{
    console.log('server is runing')
}) */

const handleserver = http.createServer((req,res)=>{
    if(req.url === '/'){
        res.writeHead(200,{'Content-Type':'text/html'})
        res.end('<h1>Welcome to Home Page</h1>')
    }
    else if(req.url === '/about'){
        res.writeHead(200,{'content-type':'text/html'})
        res.end('<h1>Welcome to About Page</h1>')
    }else if(req.url === '/contact'){
        res.writeHead(200,{'content-type':'text/html'})
        res.end('<h1>Welcome to Contact Page</h1>')
    }else{
        res.writeHead(404,{'content-type':'text/html'})
        res.end('<h1>404 Page Not Found</h1>')  
    }
})

handleserver.listen(8080,()=>{
    console.log('server is running on the port 8080')
})



