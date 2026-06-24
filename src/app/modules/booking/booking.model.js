const mongoose = require("mongoose");

const bookingSchema =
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

      userEmail: {
        type: String,
        required: true,
      },

      classId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Class",
        required: true,
      },

      className: {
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

      amount: {
        type: Number,
        required: true,
      },

      paymentStatus: {
        type: String,
        enum: [
          "pending",
          "paid",
          "failed",
        ],
        default: "pending",
      },
      paymentMethod: {
  type: String,
  default: "stripe",
},

      bookingStatus: {
        type: String,
        enum: [
          "pending",
          "confirmed",
          "cancelled",
        ],
        default: "pending",
      },

      transactionId: {
        type: String,
        default: "",
      },
    },
    {
      timestamps: true,
    }
  );

module.exports =
  mongoose.model(
    "Booking",
    bookingSchema
  );