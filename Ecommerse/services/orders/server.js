import express from "express";
import cors from "cors";
import morgan from "morgan";

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

const PORT = process.env.PORT || 3000;

// in-memory orders
const orders = [];

app.get("/health", (req, res) => res.json({ ok: true, service: "orders" }));

app.post("/", (req, res) => {
  const { username, items = [] } = req.body || {};
  if (!username || !Array.isArray(items)) return res.status(400).json({ error: "bad_request" });
  const id = "o" + (orders.length + 1);
  const total = items.reduce((s, i) => s + (i.qty * (i.price || 0)), 0);
  const order = { id, username, items, total, createdAt: new Date().toISOString() };
  orders.push(order);
  res.status(201).json(order);
});

app.get("/:username", (req, res) => {
  res.json(orders.filter(o => o.username === req.params.username));
});

app.listen(PORT, () => console.log(`orders listening on ${PORT}`));
