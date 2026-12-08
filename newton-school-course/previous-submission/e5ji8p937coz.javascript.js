};
    chatRoom: typeof chatRoom !== 'undefined' ? chatRoom : null
module.exports = {
// DO NOT MODIFY BELOW THIS LINE
// TODO 4: Trigger the 'message' event once
//         "Analytics: Incrementing message count."
//         It should log:
// TODO 3: Register second listener for 'message' event
//         "Console Logger: New message received!"
//         It should log:
chatRoom.emit('message')
// TODO 2: Register first listener for 'message' event
})
chatRoom.on('message',()=>{
   console.log("Analytics: Incrementing message count.")
})
chatRoom.on('message',()=>{
    console.log("Console Logger: New message received!")
//         named chatRoom
const chatRoom = new EventEmitter()