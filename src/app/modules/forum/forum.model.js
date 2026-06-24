const mongoose = require("mongoose");

const commentSchema =
  new mongoose.Schema(
    {
      userId: {
        type: String,
        required: true,
      },

      userName: {
        type: String,
        required: true,
      },

      comment: {
        type: String,
        required: true,
      },
    },
    {
      timestamps: true,
    }
  );

const forumSchema =
  new mongoose.Schema(
    {
      title: {
        type: String,
        required: true,
      },

      content: {
        type: String,
        required: true,
      },

      authorId: {
        type: String,
        required: true,
      },

      authorName: {
        type: String,
        required: true,
      },

      authorRole: {
        type: String,
        enum: [
          "admin",
          "trainer",
        ],
        required: true,
      },

      tags: [
        {
          type: String,
        },
      ],

      upVote: {
        type: Number,
        default: 0,
      },

      downVote: {
        type: Number,
        default: 0,
      },

      comments: [
        commentSchema,
      ],
    },
    {
      timestamps: true,
    }
  );

module.exports =
  mongoose.model(
    "Forum",
    forumSchema
  );