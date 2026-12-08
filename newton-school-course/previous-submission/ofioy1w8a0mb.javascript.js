const EventEmitter = require('events');
// TODO 1: Create an EventEmitter instance named deliveryTracker
deliveryTracker.emit('delivered')
module.exports = { 
    deliveryTracker: typeof deliveryTracker !== 'undefined' 
        ? deliveryTracker 
        : null 
const deliveryTracker = new EventEmitter()
deliveryTracker.on("delivered",()=>{
    console.log("Food has arrived! Enjoy your meal.")
})
};