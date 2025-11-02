import express from "express";
import cors from "cors";
import morgan from "morgan";
import axios from "axios";

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

const PORT = process.env.PORT || 3000;
const AUTH_URL = process.env.AUTH_URL || "http://auth:3000";
const PRODUCTS_URL = process.env.PRODUCTS_URL || "http://products:3000";
const CART_URL = process.env.CART_URL || "http://cart:3000";
const ORDERS_URL = process.env.ORDERS_URL || "http://orders:3000";

app.get("/health", (req, res) => res.json({ ok: true, service: "gateway" }));

// proxy helpers
const forward = (base) => async (req, res) => {
  try {
    const url = base + req.originalUrl.replace(/^\/api\//, "/");
    const { data, status } = await axios({
      method: req.method,
      url,
      headers: { ...req.headers, host: undefined },
      data: req.body,
      validateStatus: () => true
    });
    res.status(status).json(data);
  } catch (e) {
    res.status(502).json({ error: "upstream_error", detail: e.message });
  }
};

app.use("/api/auth", (req, res) => forward(AUTH_URL)(req, res));
app.use("/api/products", (req, res) => forward(PRODUCTS_URL)(req, res));
app.use("/api/cart", (req, res) => forward(CART_URL)(req, res));
app.use("/api/orders", (req, res) => forward(ORDERS_URL)(req, res));

app.listen(PORT, () => console.log(`gateway listening on ${PORT}`));
