const mongoose =
  require("mongoose");

const Class =
  require("../class/class.model");

const Booking =
  require("../booking/booking.model");

const getDashboardStatistics =
  async () => {

    const db =
      mongoose.connection.db;

    const totalUsers =
      await db
        .collection("user")
        .countDocuments();

    const totalTrainers =
      await db
        .collection("user")
        .countDocuments({
          role: "trainer",
        });

    const totalClasses =
      await Class.countDocuments();

    const totalBookings =
      await Booking.countDocuments();

    const paidBookings =
      await Booking.find({
        paymentStatus: "paid",
      });

    const totalRevenue =
      paidBookings.reduce(
        (sum, booking) =>
          sum + booking.amount,
        0
      );

    return {
      totalUsers,
      totalTrainers,
      totalClasses,
      totalBookings,
      totalRevenue,
    };
  };

module.exports = {
  getDashboardStatistics,
};