// server/src/index.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");

const { verifyFirebaseToken } = require("./middleware/authMiddleware");
const { errorHandler } = require("./middleware/errorMiddleware");
const { db } = require("./firebaseAdmin");

const products = require("./routes/products");
const customers = require("./routes/customers");
const orders = require("./routes/orders");
const users = require("./routes/users");

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
    credentials: true,
  })
);

app.get("/api/health", async (_req, res, next) => {
  try {
    await db.collection("_meta").doc("_ping").get();
    res.json({ ok: true, firestore: "ok" });
  } catch (e) {
    next(e);
  }
});

app.use("/api", verifyFirebaseToken);

app.use("/api/products", products);
app.use("/api/customers", customers);
app.use("/api/orders", orders);
app.use("/api/users", users);

app.use(errorHandler);

const port = Number(process.env.PORT) || 5174;
app.listen(port, () => console.log(`Server → http://localhost:${port}`));
