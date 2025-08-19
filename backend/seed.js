require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("./models/user");
const Slot = require("./models/slot");

(async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const passwordHash = await bcrypt.hash("Passw0rd!", 10);
  await User.findOneAndUpdate(
    { email: "admin@example.com" },
    { name: "Admin", email: "admin@example.com", passwordHash, role: "admin" },
    { upsert: true }
  );

  const base = new Date();
  base.setUTCHours(9, 0, 0, 0);

  for (let d = 0; d < 7; d++) {
    for (let h = 9; h < 17; h++) {
      for (let m of [0, 30]) {
        const start = new Date(base);
        start.setUTCDate(base.getUTCDate() + d);
        start.setUTCHours(h, m, 0, 0);
        const end = new Date(start); end.setMinutes(end.getMinutes() + 30);
        await Slot.updateOne({ startAt: start }, { startAt: start, endAt: end }, { upsert: true });
      }
    }
  }

  console.log("Seed complete.");
  process.exit(0);
})();
