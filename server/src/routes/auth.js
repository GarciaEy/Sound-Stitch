const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { rateLimit } = require("express-rate-limit");
const prisma = require("../prisma");

const router = express.Router();

const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 24;
const SALT_ROUNDS = 10;

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 5, // limit each IP to 5 requests per windowMs
  skipSuccessfulRequests: true, // only count failed requests toward the limit
  message:
    "Too many login attempts from this IP, please try again after 15 minutes",
});

const signupLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  limit: 10, // limit each IP to 10 requests per windowMs
  message:
    "Too many signup attempts from this IP, please try again after an hour",
});

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readCredentials(body) {
  const email =
    typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

  const password = typeof body.password === "string" ? body.password : "";
  return { email, password };
}

function signToken(user) {
  return jwt.sign({ sub: user.id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
}

function publicUser(user) {
  return {
    id: user.id,
    email: user.email,
  };
}

router.post("/signup", signupLimiter, async (req, res, next) => {
  try {
    const { email, password } = readCredentials(req.body);

    if (!EMAIL_PATTERN.test(email)) {
      return res.status(400).json({ error: "Invalid email address." });
    }

    if (password.length < MIN_PASSWORD_LENGTH) {
      return res.status(400).json({
        error: `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`,
      });
    }

    if (password.length > MAX_PASSWORD_LENGTH) {
      return res.status(400).json({
        error: `Password must be no more than ${MAX_PASSWORD_LENGTH} characters.`,
      });
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: "Email is already in use." });
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    const newUser = await prisma.user.create({
      data: { email, passwordHash: hashedPassword },
    });

    const token = signToken(newUser);
    res.json({ user: publicUser(newUser), token });
  } catch (err) {
    next(err);
  }
});

router.post("/login", loginLimiter, async (req, res, next) => {
  try {
    const { email, password } = readCredentials(req.body);
    if (!email || !password) {
      return res
        .status(400)
        .json({ error: "Email and password are required." });
    }

    const user = await prisma.user.findUnique({ where: { email } });
    const ok = user && (await bcrypt.compare(password, user.passwordHash));
    if (!ok) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const token = signToken(user);
    res.json({ user: publicUser(user), token });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
