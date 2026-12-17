import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { rateLimit } from "express-rate-limit";
import authRoutes from "./routes/auth.js";
import orderRoutes from "./routes/order.js";
import paymentRoutes from "./routes/payment.js";
import profileRoutes from "./routes/profile.js";
import productRoutes from "./routes/product.js";
import cartRoutes from "./routes/cart.js";
import adminRoutes from "./routes/admin.js";
import supportRoutes from "./routes/support.js";
import aiRoutes from "./routes/ai.js";
import supplyChainRoutes from "./routes/supplyChain.js";
import analyticsRoutes from "./routes/analytics.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { startOrderExpiryCron } from "./jobs/expireOrders.js";
import { startAutomations } from "./jobs/automations.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173", credentials: true }));
app.use(cookieParser());
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false,
  })
);
app.use(
  express.json({
    verify: (req, _res, buf) => {
      if (req.originalUrl.includes("/webhook")) {
        req.rawBody = buf.toString();
      }
    },
  })
);

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/product", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/order", orderRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/support", supportRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/supply-chain", supplyChainRoutes);
app.use("/api/analytics", analyticsRoutes);

app.use(errorHandler);

// Health check
app.get("/", (req, res) => {
  res.json({ message: "Kince E-Commerce API is running" });
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/ecommerce");
    console.log("✅ MongoDB connected");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1);
  }
};

if (process.env.NODE_ENV !== "test") {
  connectDB().then(() => {
    startOrderExpiryCron();
    startAutomations();
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  });
}

export default app;