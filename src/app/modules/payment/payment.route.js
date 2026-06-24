const express =
  require("express");

const {
  createPayment,
} = require("./payment.controller");

const router =
  express.Router();

router.post(
  "/create-payment-intent",
  createPayment
);

module.exports = router;