const express = require("express");

const {
  createTrainerApplication,
  getAllTrainerApplications,
  getTrainerApplicationById,
  approveTrainerApplication,
  getApprovedTrainers,
  rejectTrainerApplication,
} = require("./trainer.controller");
const verifyAuth =
  require("../../middleware/auth");

const authorize =
  require("../../middleware/role");

const router = express.Router();

router.post(
  "/apply",
  verifyAuth,
  authorize("member"),
  createTrainerApplication
);
router.get(
  "/applications",
  verifyAuth,
  authorize("admin"),
  getAllTrainerApplications
);
router.get(
  "/applications/:id",
  getTrainerApplicationById
);
router.patch(
  "/applications/:id/approve",
  approveTrainerApplication
);
router.get(
  "/approved",
  getApprovedTrainers
);
router.patch(
  "/applications/:id/reject",
  rejectTrainerApplication
);

module.exports = router;

