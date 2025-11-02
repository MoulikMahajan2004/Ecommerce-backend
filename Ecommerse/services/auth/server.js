import express from "express";
import cors from "cors";
import morgan from "morgan";

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

const PORT = process.env.PORT || 3000;

app.get("/health", (req, res) => res.json({ ok: true, service: "auth" }));

// Dummy login – issues a fake token for any username
app.post("/login", (req, res) => {
  const { username = "guest" } = req.body || {};
  const token = Buffer.from(`${username}:fake`).toString("base64");
  res.json({ token, user: { username } });
});

app.listen(PORT, () => console.log(`auth listening on ${PORT}`));
