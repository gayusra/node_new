const fs = require('fs');

const readStream = fs.createReadStream('example.txt', 'utf8');

readStream.on('data', (chunk) => {
    console.log('Received chunk:');
    console.log(chunk);
});

readStream.on('end', () => {
    console.log('Finished reading file.');
});


/* What happens?

createReadStream() reads file in chunks

'data' event → triggered for every chunk

'end' → when file reading is finished

//Custom Readable Stream Example
/* const { Readable } = require('stream');

class MyReadableStream extends Readable {
    constructor(options) {
        super(options);
        this.data = ['Hello', 'World', 'Node.js'];
    }

    _read(size) {
        if (this.data.length === 0) {
            this.push(null); // No more data
        } else {
            this.push(this.data.shift());
        }
    }
}

const myStream = new MyReadableStream();

myStream.on('data', (chunk) => {
    console.log(chunk.toString());
}); */
