//Basic Syntax

const EventEmitter = require('events');
const emitter = new EventEmitter();

// Listen to event
emitter.on('eventName', () => {
    console.log("Event triggered!");
});

// Emit event
/* emitter.emit('eventName');


//✅ Example 1: Simple Custom Event
const EventEmitter = require('events');
const event = new EventEmitter();

// Listener
event.on('greet', () => {
    console.log("Hello! Welcome to Node.js Events");
});

// Trigger
event.emit('greet');
 */
//✅ Example 2: Passing Data in Events

const event = new EventEmitter();

event.on('student', (name, age) => {
    console.log(`Student Name: ${name}`);
    console.log(`Student Age: ${age}`);
});

event.emit('student', 'Arun', 22);

//Example 3: Real-World Example (Server Event)
const http = require('http');
const server = http.createServer();

server.on('request', (req, res) => {
    res.write("Request Received!");
    res.end();
});

server.listen(3000);
