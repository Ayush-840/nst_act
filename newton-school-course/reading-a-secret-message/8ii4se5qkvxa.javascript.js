const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, 'secret.txt');
// TODO 1: Create a read stream for secret.txt
//         using fs.createReadStream()
//         Pass 'utf-8' as the second argument
const reader = fs.createReadStream(filePath,'utf-8')
// TODO 2: Listen for the 'data' event
//         and print the chunk to the console
reader.on('data',(chunk)=>{
    console.log(chunk)
})
// DO NOT MODIFY BELOW THIS LINE
module.exports = { reader: typeof reader !== 'undefined' ? reader : null };