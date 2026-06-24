const Forum = require("./forum.model");
const ForumVote =
  require("./forumVote.model");

const createForumIntoDB =
  async (payload) => {
    return await Forum.create(
      payload
    );
  };

const getAllForumsFromDB =
  async () => {
    return await Forum.find()
      .sort({
        createdAt: -1,
      });
  };

const getForumByIdFromDB =
  async (id) => {
    return await Forum.findById(
      id
    );
  };

const deleteForumFromDB =
  async (id) => {
    return await Forum.findByIdAndDelete(
      id
    );
  };

const voteForumIntoDB =
  async (
    forumId,
    userId,
    voteType
  ) => {

    const forum =
      await Forum.findById(
        forumId
      );

    if (!forum) {
      throw new Error(
        "Forum not found"
      );
    }

    const existingVote =
      await ForumVote.findOne({
        forumId,
        userId,
      });

    if (existingVote) {
      throw new Error(
        "You already voted on this forum"
      );
    }

    await ForumVote.create({
      forumId,
      userId,
      voteType,
    });

    if (
      voteType ===
      "upvote"
    ) {
      forum.upVote += 1;
    }

    if (
      voteType ===
      "downvote"
    ) {
      forum.downVote += 1;
    }

    await forum.save();

    return forum;
  };

const addCommentIntoDB =
  async (
    forumId,
    payload
  ) => {
    return await Forum.findByIdAndUpdate(
      forumId,
      {
        $push: {
          comments: payload,
        },
      },
      {
        new: true,
      }
    );
  };

module.exports = {
  createForumIntoDB,
  getAllForumsFromDB,
  getForumByIdFromDB,
  deleteForumFromDB,
  voteForumIntoDB,
  addCommentIntoDB,
};