const {bookingService,
    markBookingAsPaidIntoDB,
} =
  require("./booking.service");

const createBooking =
  async (req, res) => {
    try {
      const result =
        await bookingService.createBookingIntoDB(
          req.body
        );

      res.status(201).json({
        success: true,
        message:
          "Booking created",
        data: result,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message:
          error.message,
      });
    }
  };

const getAllBookings =
  async (req, res) => {
    const result =
      await bookingService.getAllBookingsFromDB();

    res.json({
      success: true,
      data: result,
    });
  };

const getSingleBooking =
  async (req, res) => {
    const result =
      await bookingService.getSingleBookingFromDB(
        req.params.id
      );

    res.json({
      success: true,
      data: result,
    });
  };

const getUserBookings =
  async (req, res) => {
    const result =
      await bookingService.getUserBookingsFromDB(
        req.params.userId
      );

    res.json({
      success: true,
      data: result,
    });
  };

const confirmBooking =
  async (req, res) => {
    const result =
      await bookingService.updateBookingStatusIntoDB(
        req.params.id,
        "confirmed"
      );

    res.json({
      success: true,
      data: result,
    });
  };

const cancelBooking =
  async (req, res) => {
    const result =
      await bookingService.updateBookingStatusIntoDB(
        req.params.id,
        "cancelled"
      );

    res.json({
      success: true,
      data: result,
    });
  };

const deleteBooking =
  async (req, res) => {
    await bookingService.deleteBookingFromDB(
      req.params.id
    );

    res.json({
      success: true,
      message:
        "Booking deleted",
    });
  };

  const paymentSuccess =
  async (req, res) => {
    try {

      const result =
        await markBookingAsPaidIntoDB(
          req.params.id,
          req.body.transactionId
        );

      res.status(200).json({
        success: true,
        message:
          "Payment Successful",
        data: result,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message:
          error.message,
      });

    }
  };

module.exports = {
  createBooking,
  getAllBookings,
  getSingleBooking,
  getUserBookings,
  confirmBooking,
  cancelBooking,
  deleteBooking,
  paymentSuccess,
};