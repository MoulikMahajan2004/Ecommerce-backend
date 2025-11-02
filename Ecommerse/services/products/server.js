import express from "express";
import cors from "cors";
import morgan from "morgan";

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

const PORT = process.env.PORT || 3000;

const products = [
  { id: "p1", name: "T-Shirt", price: 19.99 },
  { id: "p2", name: "Sneakers", price: 59.0 },
  { id: "p3", name: "Hat", price: 12.5 }
];

app.get("/health", (req, res) => res.json({ ok: true, service: "products" }));
app.get("/products", (req, res) => res.json(products));
app.get("/products/:id", (req, res) => {
  const p = products.find(x => x.id === req.params.id);
  if (!p) return res.status(404).json({ error: "not_found" });
  res.json(p);
});

app.listen(PORT, () => console.log(`products listening on ${PORT}`));
