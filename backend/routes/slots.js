const router = require("express").Router();
const Slot = require("../models/slot");
const Booking = require("../models/bookings");

router.get("/", async (req, res) => {
  const { from, to } = req.query;
  const slots = await Slot.find({
    startAt: { $gte: new Date(from), $lte: new Date(to) }
  }).lean();

  const booked = await Booking.find({}, "slotId").lean();
  const bookedIds = new Set(booked.map(b => String(b.slotId)));
  const available = slots.filter(s => !bookedIds.has(String(s._id)));
  res.json(available);
});

module.exports = router;
