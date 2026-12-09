const path = require("path");
let filepath = path.join(__dirname, "secret", "message.txt");
function readMessage() {
  try {
    const data = fs.readFileSync(filepath, "utf8");
    console.log(data);
    return data;
  } catch (err) {
    console.log(err);
  }
}
module.exports = readMessage;
const fs = require("node:fs");