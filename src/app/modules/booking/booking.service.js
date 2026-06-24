const Booking = require("./booking.model");
const Class = require("../class/class.model");

const createBookingIntoDB =
  async (payload) => {

    const classData =
      await Class.findById(
        payload.classId
      );

    if (!classData) {
      throw new Error(
        "Class not found"
      );
    }

    const existingBooking =
      await Booking.findOne({
        userId: payload.userId,
        classId: payload.classId,
      });

    if (existingBooking) {
      throw new Error(
        "Already booked this class"
      );
    }

    return await Booking.create({
      ...payload,

      className:
        classData.className,

      trainerId:
        classData.trainerId,

      trainerName:
        classData.trainerName,

      amount:
        classData.price,
    });
  };

const getAllBookingsFromDB =
  async () => {
    return await Booking.find().sort({
      createdAt: -1,
    });
  };

const getSingleBookingFromDB =
  async (id) => {
    return await Booking.findById(
      id
    );
  };

const getUserBookingsFromDB =
  async (userId) => {
    return await Booking.find({
      userId,
    }).sort({
      createdAt: -1,
    });
  };

const updateBookingStatusIntoDB =
  async (id, status) => {
    return await Booking.findByIdAndUpdate(
      id,
      {
        bookingStatus:
          status,
      },
      {
        new: true,
      }
    );
  };

const deleteBookingFromDB =
  async (id) => {
    return await Booking.findByIdAndDelete(
      id
    );
  };
  const markBookingAsPaidIntoDB =
  async (
    bookingId,
    transactionId
  ) => {

    const booking =
      await Booking.findById(
        bookingId
      );

    if (!booking) {
      throw new Error(
        "Booking not found"
      );
    }

    booking.paymentStatus =
      "paid";

    booking.bookingStatus =
      "confirmed";

    booking.transactionId =
      transactionId;

    await booking.save();

    return booking;
  };

module.exports = {
  createBookingIntoDB,
  getAllBookingsFromDB,
  getSingleBookingFromDB,
  getUserBookingsFromDB,
  updateBookingStatusIntoDB,
  deleteBookingFromDB,
  markBookingAsPaidIntoDB,
};