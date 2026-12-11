const express = require("express");
const prisma = require("../prisma");

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const members = await prisma.member.findMany({
      orderBy: { number: "asc" },
      include: { tracks: { orderBy: { position: "asc" } } },
    });
    res.json({ members });
  } catch (err) {
    next(err);
  }
});

router.get("/:slug", async (req, res, next) => {
  try {
    const slug = String(req.params.slug).toLowerCase();

    if (!/^[a-z-]+$/.test(slug)) {
      return res.status(400).json({ error: "Invalid member." });
    }

    const member = await prisma.member.findUnique({
      where: { slug },
      include: { tracks: { orderBy: { position: "asc" } } },
    });
    if (!member) {
      return res.status(404).json({ error: "Member not found." });
    }

    res.json({ member });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
