const mongoose = require("mongoose");

const slotSchema = new mongoose.Schema({
  startAt: Date,
  endAt: Date
}, { timestamps: true });

module.exports = mongoose.model("Slot", slotSchema);
