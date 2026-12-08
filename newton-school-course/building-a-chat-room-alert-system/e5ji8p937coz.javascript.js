//         It should log:
//         "Console Logger: New message received!"
// TODO 3: Register second listener for 'message' event
//         It should log:
//         "Analytics: Incrementing message count."
// TODO 4: Trigger the 'message' event once
// DO NOT MODIFY BELOW THIS LINE
module.exports = {
// TODO 2: Register first listener for 'message' event
chatRoom.on('message',()=>{
const chatRoom = new EventEmitter()
//         named chatRoom
// TODO 1: Create an EventEmitter instance
const EventEmitter = require('events');
    console.log("Console Logger: New message received!")
})
chatRoom.on('message',()=>{
   console.log("Analytics: Incrementing message count.")
})
    chatRoom: typeof chatRoom !== 'undefined' ? chatRoom : null
chatRoom.emit('message')
};