const express =
  require("express");

const {
  createClass,
  getAllClasses,
  getSingleClass,
  updateClass,
  deleteClass,
} = require("./class.controller");
const verifyAuth =
  require(
    "../../middleware/auth"
  );

const authorize =
  require(
    "../../middleware/role"
  );

const router =
  express.Router();

router.post(
  "/", verifyAuth,
  authorize("admin", "trainer"),
  createClass
);

router.get(
  "/",
  getAllClasses
);

router.get(
  "/:id",
  getSingleClass
);

router.patch(
  "/:id",
  verifyAuth,
  authorize("admin", "trainer"),
  updateClass
);

router.delete(
  "/:id", verifyAuth,
  authorize("admin", "trainer"),
  deleteClass
);

module.exports = router;