const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    driver_id: {
      type: String,
      required: true,
    },
    speed: {
      type: Number,
      required: true,
    },
    event_type: {
      type: String,
      enum: ["normal", "overspeed"],
    },
    risk_score: {
      type: Number,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Event", eventSchema);