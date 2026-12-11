const express = require("express");
const prisma = require("../prisma");

const router = express.Router();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.get("/count", async (req, res, next) => {
  try {
    const count = await prisma.guestbookEntry.count();
    res.json({ count });
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const email =
      typeof req.body.email === "string"
        ? req.body.email.trim().toLowerCase()
        : "";

    if (!EMAIL_PATTERN.test(email) || email.length > 254) {
      return res
        .status(400)
        .json({ error: "Please enter a valid email address." });
    }

    const existing = await prisma.guestbookEntry.findUnique({
      where: { email },
    });
    if (existing) {
      return res.json({ message: "You're already on the club list!" });
    }

    await prisma.guestbookEntry.create({ data: { email } });
    res.status(201).json({ message: "Welcome to the club!" });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
