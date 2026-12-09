const bookingService = require("../services/bookingService");
function createBooking(req, res) {
  const { guestName, roomType, isWeekend } = req.body;
  // TODO: Pricing does not belong in the controller.
  // Move the complete price calculation into the service layer.
  const basePrice = 120;
  const weekendSurcharge = 50;
  const totalPrice = isWeekend
    ? basePrice + weekendSurcharge
    : basePrice;
  const booking = bookingService.createBooking(
    guestName,
    roomType,
    totalPrice
  );
  return res.json(booking);
}
module.exports = {
  createBooking
};