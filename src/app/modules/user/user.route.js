const express =
  require("express");

const {
  syncUser,
  getMe,
  getAllUsers,
  getSingleUser,
  updateRole,
  deleteUser,
} = require("./user.controller");
const verifyAuth =
  require("../../middleware/auth");

const authorize =
  require("../../middleware/role");

const router =
  express.Router();

router.post(
  "/sync",
  syncUser
);
router.get(
  "/me/:authUserId",
  getMe
);
router.get(
  "/",
  verifyAuth,
  authorize("admin"),
  getAllUsers
);

router.get(
  "/:id",
  verifyAuth,
  authorize("admin"),
  getSingleUser
);

router.patch(
  "/:id/role",
  verifyAuth,
  authorize("admin"),
  updateRole
);

router.delete(
  "/:id",
  verifyAuth,
  authorize("admin"),
  deleteUser
);


module.exports = router;