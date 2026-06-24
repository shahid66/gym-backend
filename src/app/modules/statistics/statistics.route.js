const express =
  require("express");

const {
  getStatistics,
} = require(
  "./statistics.controller"
);

const router =
  express.Router();

router.get(
  "/dashboard",
  getStatistics
);

module.exports = router;