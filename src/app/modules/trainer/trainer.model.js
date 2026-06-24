const mongoose = require("mongoose");

const trainerApplicationSchema =
  new mongoose.Schema(
    {
      userId: {
        type: String,
        required: true,
      },

      name: {
        type: String,
        required: true,
      },

      email: {
        type: String,
        required: true,
      },

      age: {
        type: Number,
        required: true,
      },

      skills: {
        type: String,
        required: true,
      },

      experience: {
        type: Number,
        required: true,
      },

      bio: {
        type: String,
        required: true,
      },

      status: {
        type: String,
        enum: [
          "pending",
          "approved",
          "rejected",
        ],
        default: "pending",
      },
    },
    {
      timestamps: true,
    }
  );

module.exports =
  mongoose.model(
    "TrainerApplication",
    trainerApplicationSchema
  );