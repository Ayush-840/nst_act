const EventEmitter = require('events');
// BUG: The emit and listener are in the wrong order.
// Fix the code so that "Ka-ching! An item was sold."
// is printed to the console.
const store = new EventEmitter();
store.on('sale', () => {
// DO NOT MODIFY BELOW THIS LINE
module.exports = { store };
    console.log("Ka-ching! An item was sold.");
});
store.emit('sale');