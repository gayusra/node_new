
const fs = require('fs')
const path = require('path')
const fsPromises = require('fs').promises

//read file



fs.readFile(path.join(__dirname,'files','start.txt'), 'utf8',(err,data)=>{
    if(err) {
        throw err;
    }
    console.log(data)
})


//write file and append the file
fs.writeFile(path.join(__dirname,'files','write.txt'), 'welcome to write page text!',(err)=>{
    if(err){
        throw err
       
    }
    console.log('write complete')

    
    fs.appendFile(path.join(__dirname,'files','write.txt'),'\n\n thank you',(err)=>{
        if(err){
            throw err
        }
        console.log('file append')


        fs.rename(path.join(__dirname,'files','test.txt'),path.join(__dirname,'files','testchnage.txt'),(err)=>{
            if(err){
                throw err
            }
            console.log('file renamed')
        })
    })
         
}) 



const file = async () =>{
    try{
        const data =  await fsPromises.readFile(path.join(__dirname,'files','start.txt'),'utf8')
        console.log('read complete')
         await fsPromises.writeFile(path.join(__dirname,'files','demo.txt'),'welcome Gayu')
         console.log('testing...')
         console.log('Write complete')
         await fsPromises.appendFile(path.join(__dirname,'files','demo.txt'),'\n Thank you \n')
         console.log('append complete')
         await fsPromises.rename(path.join(__dirname,'files','demo.txt'),path.join(__dirname,'files','newfile.txt'))
        console.log('rename complete')
        await fsPromises.unlink(path.join(__dirname,'files','start.txt'))
        console.log('delete complete')
        


    }catch(err){
        console.log(err)
    }
}
file()
