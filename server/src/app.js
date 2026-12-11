require("dotenv").config(); // load .env into process.env FIRST
const express = require("express");
const cors = require("cors");

for (const name of [
  "DATABASE_URL",
  "JWT_SECRET",
  "CLIENT_ORIGIN",
  "STRIPE_SECRET_KEY",
]) {
  if (!process.env[name]) {
    throw new Error(
      `Missing required environment variable: ${name} (see .env.example)`,
    );
  }
}

const app = express();
app.set("trust proxy", 1);

app.use(cors({ origin: process.env.CLIENT_ORIGIN }));
app.use(express.json());

const api = express.Router();
api.get("/health", (req, res) => res.json({ ok: true }));
api.use("/auth", require("./routes/auth"));
api.use("/me", require("./routes/me"));
api.use("/products", require("./routes/products"));
api.use("/members", require("./routes/members"));
api.use("/guestbook", require("./routes/guestbook"));
api.use("/orders", require("./routes/orders"));
api.use("/", require("./routes/checkout"));

app.use("/api", api);
app.use("/.netlify/functions/api", api);

app.use((req, res) => res.status(404).json({ error: "Not found." }));

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Request body is not valid JSON." });
  }
  console.error(err);
  res.status(500).json({ error: "Something went wrong on the server." });
});

module.exports = app;
