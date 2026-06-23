const fs = require('fs');

const writeStream = fs.createWriteStream('output.txt');

writeStream.write('Hello\n');
writeStream.write('This is Node.js Streams\n');

writeStream.end();

writeStream.on('finish', () => {
    console.log('Finished writing file.');
});


/* What happens?

write() → writes chunk

end() → closes stream

'finish' → writing complete */