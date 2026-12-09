// const bookingDatabase = require("../database/bookingDatabase");
const createBooking = require("../controllers/bookingController")
// TODO:
// // 1. Change this function to accept guestName, roomType, and isWeekend.
// // 2. Calculate the total price inside this service.
// // 3. Call the database only after the total price is calculated.
// function createBooking(guestName, roomType, totalPrice) {
//   return bookingDatabase.saveBooking({
//     guestName,
//     roomType,
//     totalPrice
//   });
// }
// module.exports = {
//   createBooking
// };
const bookingDatabase = require("../database/bookingDatabase");
function createBooking(guestName, roomType, isWeekend) {
  const basePrice = 120;
  let totalPrice = basePrice;
  if (isWeekend === true) {
    totalPrice = totalPrice + 50;
  }
  return bookingDatabase.saveBooking({
    guestName,
    roomType,
    totalPrice
  });
}
module.exports = {
  createBooking
};