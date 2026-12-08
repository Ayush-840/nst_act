// TODO 2: Register first listener for 'message' event
//         It should log:
//         "Console Logger: New message received!"
chatRoom.on("message",()=>{
    console.log("Console Logger: New message received!")
})
chatRoom.on("message",()=>{
    console.log("Analytics: Incrementing message count.")
})
// TODO 3: Register second listener for 'message' event
//         It should log:
//         "Analytics: Incrementing message count."
chatRoom.emit("message")
// TODO 4: Trigger the 'message' event once
// DO NOT MODIFY BELOW THIS LINE
module.exports = {
    chatRoom: typeof chatRoom !== 'undefined' ? chatRoom : null
};