const router = require("express").Router();
const Booking = require("../models/bookings");
const auth = require("../middleware/auth");

router.post("/", auth("patient"), async (req, res) => {
  try {
    const doc = await Booking.create({ userId: req.user.sub, slotId: req.body.slotId });
    res.status(201).json(doc);
  } catch (e) {
    if (e?.code === 11000) return res.status(409).json({ error: "SLOT_TAKEN" });
    res.status(400).json({ error: "BAD_REQUEST" });
  }
});

router.get("/mine", auth("patient"), async (req, res) => {
  const out = await Booking.find({ userId: req.user.sub }).populate("slotId");
  res.json(out);
});

router.get("/all", auth("admin"), async (req, res) => {
  const out = await Booking.find().populate("userId").populate("slotId");
  res.json(out);
});

module.exports = router;
