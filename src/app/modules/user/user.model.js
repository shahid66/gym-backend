const mongoose = require("mongoose");

const userSchema =
  new mongoose.Schema(
    {
      authUserId: {
        type: String,
        required: true,
        unique: true,
      },

      name: {
        type: String,
        required: true,
      },

      email: {
        type: String,
        required: true,
        unique: true,
      },

      image: {
        type: String,
        default: "",
      },

      role: {
        type: String,
        enum: [
          "admin",
          "trainer",
          "member",
        ],
        default: "member",
      },

      isTrainerApproved: {
        type: Boolean,
        default: false,
      },
    },
    {
      timestamps: true,
    }
  );

module.exports =
  mongoose.model(
    "User",
    userSchema
  );