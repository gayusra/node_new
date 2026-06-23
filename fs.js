


/*Where to Use the fs Module:
    File Management: When your application needs to manage files, such as saving user-generated content, reading configuration files, or generating reports.
    Logging: To create and maintain log files for recording events or errors in your application.
    Temporary File Storage: If your app needs to store temporary data that can be read and deleted later.
    Configuration Management: For reading and writing configuration files, particularly in server-side applications.
    Batch Processing: When you need to process files in bulk, such as reading, processing, and moving files between directories.*/
















//Example 1: Create & Write to a File
const fs = require('fs');

fs.writeFile('example.txt', 'Hello Node.js!', (err) => {
    if (err) throw err;
    console.log('File created successfully!');
});

//Read a File
const fs = require('fs');

fs.readFile('example.txt', 'utf8', (err, data) => {
    if (err) throw err;
    console.log(data);
});
//utf8 converts file content into readable text.

//Append Data to File
fs.appendFile('example.txt', '\nWelcome to backend!', (err) => {
    if (err) throw err;
    console.log('Content added!');
});

//Delete File
fs.unlink('example.txt', (err) => {
    if (err) throw err;
    console.log('File deleted!');
});
