const express =
  require("express");

const {
  createBooking,
  getAllBookings,
  getSingleBooking,
  getUserBookings,
  confirmBooking,
  cancelBooking,
  deleteBooking,
  paymentSuccess,
} = require("./booking.controller");

const router =
  express.Router();

router.post(
  "/",
  createBooking
);

router.get(
  "/",
  getAllBookings
);

router.get(
  "/user/:userId",
  getUserBookings
);

router.get(
  "/:id",
  getSingleBooking
);

router.patch(
  "/:id/confirm",
  confirmBooking
);

router.patch(
  "/:id/cancel",
  cancelBooking
);

router.delete(
  "/:id",
  deleteBooking
);
router.patch(
  "/:id/pay",
  paymentSuccess
);

module.exports = router;