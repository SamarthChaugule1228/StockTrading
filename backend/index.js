const express = require("express");
const app = express();
require("dotenv").config();

const mongoose = require("mongoose");
const { HoldingsModel } = require("./models/HoldingsModel");
const { PositionsModel } = require("./models/PositionsModel");
const { OrdersModel } = require("./models/OrdersModel");

const cors = require("cors");
const cookieParser = require("cookie-parser");

const authRoute = require("./Routes/AuthRoute");

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

// ✅ CORS (Allow Amplify + Localhost)
app.use(
  cors({
    origin: [
      "https://main.d2i8zedwjnagut.amplifyapp.com",
      "http://localhost:3000",
      "http://localhost:5173"
    ],
    credentials: true,
  })
);

// ✅ Body parser (Express built-in)
app.use(express.json());

// ✅ Cookies
app.use(cookieParser());

// ✅ Routes
app.get("/allHoldings", async (req, res) => {
  const allHoldings = await HoldingsModel.find({});
  res.json(allHoldings);
});

app.get("/allPositions", async (req, res) => {
  const allPositions = await PositionsModel.find({});
  res.json(allPositions);
});

app.get("/allOrders", async (req, res) => {
  const allOrders = await OrdersModel.find({});
  res.json(allOrders);
});

app.post("/newOrder", async (req, res) => {
  const order = new OrdersModel({
    name: req.body.name,
    qty: req.body.qty,
    price: req.body.price,
    mode: req.body.mode,
  });

  await order.save();
  res.send("Order saved!!");
});

// ✅ Auth Routes
app.use("/", authRoute);

// ✅ Start Server + DB Connect
app.listen(PORT, async () => {
  try {
    await mongoose.connect(uri);
    console.log("✅ Database Connected");
    console.log(`✅ Server Listening on PORT ${PORT}`);
  } catch (err) {
    console.log("❌ MongoDB connection error:", err.message);
  }
});
