const mongoose = require("mongoose");

const classSchema =
  new mongoose.Schema(
    {
      className: {
        type: String,
        required: true,
      },

      image: {
        type: String,
        required: true,
      },

      category: {
        type: String,
        enum: [
          "Weight Loss",
          "Strength Training",
          "Yoga",
          "Cardio",
          "CrossFit",
          "Zumba",
        ],
        required: true,
      },

      difficultyLevel: {
        type: String,
        enum: [
          "Beginner",
          "Intermediate",
          "Advanced",
        ],
        required: true,
      },

      duration: {
        type: String, // minutes
        required: true,
      },

      scheduleDays: [
        {
          type: String,
          enum: [
            "Saturday",
            "Sunday",
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
          ],
        },
      ],

      scheduleTime: {
        type: String,
        required: true,
      },

      price: {
        type: Number,
        required: true,
      },

      description: {
        type: String,
        required: true,
      },

      trainerId: {
        type: String,
        required: true,
      },

      trainerName: {
        type: String,
        required: true,
      },

      totalBookings: {
        type: Number,
        default: 0,
      },

      status: {
        type: String,
        enum: [
          "active",
          "inactive",
        ],
        default: "active",
      },
    },
    {
      timestamps: true,
    }
  );

module.exports =
  mongoose.model(
    "Class",
    classSchema
  );