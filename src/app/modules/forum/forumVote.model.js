const mongoose =
  require("mongoose");

const forumVoteSchema =
  new mongoose.Schema(
    {
      forumId: {
        type: String,
        required: true,
      },

      userId: {
        type: String,
        required: true,
      },

      voteType: {
        type: String,
        enum: [
          "upvote",
          "downvote",
        ],
        required: true,
      },
    },
    {
      timestamps: true,
    }
  );

module.exports =
  mongoose.model(
    "ForumVote",
    forumVoteSchema
  );