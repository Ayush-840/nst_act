const fs = require('fs')
}
function readMessage() {
const path = require('path')
const filepath = path.join(__dirname,"secret","message.txt")
    let data = fs.readFileSync(filepath,'utf-8')
    console.log(data)
    return
module.exports = readMessage;