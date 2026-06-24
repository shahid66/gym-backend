const express = require("express");

const userRoutes = require(
  "../modules/user/user.route"
);

const trainerRoutes = require(
  "../modules/trainer/trainer.route"
);
const classRoutes =
  require(
    "../modules/class/class.route"
  );
const bookingRoutes =
  require(
    "../modules/booking/booking.route"
  );

  const statisticsRoutes =
  require(
    "../modules/statistics/statistics.route"
  );
  const forumRoutes =
  require(
    "../modules/forum/forum.route"
  );

const router = express.Router();

router.use(
  "/users",
  userRoutes
);

router.use(
  "/trainers",
  trainerRoutes
);


router.use(
  "/classes",
  classRoutes
);


router.use(
  "/bookings",
  bookingRoutes
);


router.use(
  "/statistics",
  statisticsRoutes
);

router.use(
  "/forums",
  forumRoutes
);

module.exports = router;