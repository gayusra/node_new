
const fs = require('fs')
const path = require('path')


//write file
/* fs.writeFile('example.txt','hello welcomee to node.js',(err)=>{
   if(err) throw err
   console.log('file creadted succesfully')
}) */

  //read file
 /*  fs.readFile('example.txt','utf-8',(err,data)=>{
     if(err) throw err
     console.log(data)
  })
 */
  //utf8 converts file content into readable text.

  //this is wrong method
  /* fs.writeFile('example.txt','banu is a good girl',(err) => {
    if(err) throw err
    console.log('file writed success')

  }) */

    //appendfile

/*     fs.appendFile('example.txt','\nhello banu welcome to node.js',(err) =>{
      if(err) throw err
      console.log('file appended succesfully')
    })
 */
    //delete file

   /*  fs.unlink('example.txt',(err)=>{
      if(err) throw err
      console.log('deleted successfuly')
    }) */

/* 
   fs.readFile(path.join(__dirname,'files','demo.txt'),'utf-8',(err,data)=>{
      if(err) throw err
      console.log('file readedd ' ,data)
   }) */

     fs.rename(path.join(__dirname,'files','demo.txt'),path.join(__dirname,'files','testchnage.txt'),(err)=>{
            if(err){
                throw err
            }
            console.log('file renamed')
        })

 /*    fs.readFile(path.join(__dirname)) */
 console.log(path.join(__dirname))


















const fs = require('fs')
const http = require('http')

const server = http.createServer((req, res) => {
  fs.readFile('test.txt', (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain' })
      res.end('Error reading file')
      return
    }

    res.writeHead(200, { 'Content-Type': 'text/plain' })
    res.write(data)
    res.end()
  })
})

server.listen(4000, () => {
  console.log('server is running on port 4000')
})



