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