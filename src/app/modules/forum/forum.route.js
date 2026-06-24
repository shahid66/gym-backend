const express =
  require("express");

const {
  createForum,
  getAllForums,
  getForumById,
  deleteForum,
  voteForum,
  addComment,
} = require("./forum.controller");
const verifyAuth =
  require("../../middleware/auth");

const authorize =
  require("../../middleware/role");

const router =
  express.Router();

router.post(
  "/", verifyAuth,
  authorize(
    "admin",
    "trainer"
  ),
  createForum
);

router.get(
  "/",
  getAllForums
);

router.get(
  "/:id",
  getForumById
);

router.patch(
  "/:id/vote",
  verifyAuth,
  voteForum
);

router.patch(
  "/:id/comment",
  verifyAuth,
  addComment
);

router.delete(
  "/:id",
  deleteForum
);

module.exports = router;