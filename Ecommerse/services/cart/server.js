import express from "express";
import cors from "cors";
import morgan from "morgan";

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

const PORT = process.env.PORT || 3000;

// in-memory carts – { username: [{productId, qty}] }
const carts = {};

app.get("/health", (req, res) => res.json({ ok: true, service: "cart" }));

app.post("/add", (req, res) => {
  const { username, productId, qty = 1 } = req.body || {};
  if (!username || !productId) return res.status(400).json({ error: "bad_request" });
  carts[username] ||= [];
  const existing = carts[username].find(i => i.productId === productId);
  if (existing) existing.qty += qty; else carts[username].push({ productId, qty });
  res.json({ ok: true, cart: carts[username] });
});

app.get("/:username", (req, res) => {
  res.json(carts[req.params.username] || []);
});

app.post("/clear", (req, res) => {
  const { username } = req.body || {};
  carts[username] = [];
  res.json({ ok: true });
});

app.listen(PORT, () => console.log(`cart listening on ${PORT}`));
