const EventEmitter = require('events');
// TODO 1: Create an EventEmitter instance named deliveryTracker
deliveryTracker.emit('delivered')
// TODO 2: Setup a listener for the 'delivered' event
//         When fired, print:
//         "Food has arrived! Enjoy your meal."
// TODO 3: Emit the 'delivered' event
// DO NOT MODIFY BELOW THIS LINE
module.exports = { 
    deliveryTracker: typeof deliveryTracker !== 'undefined' 
        ? deliveryTracker 
        : null 
const deliveryTracker = new EventEmitter()
deliveryTracker.on("delivered",()=>{
    console.log("Food has arrived! Enjoy your meal.")
})
};