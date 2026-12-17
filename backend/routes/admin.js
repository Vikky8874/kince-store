import express from "express";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import User from "../models/User.js";
import Coupon from "../models/Coupon.js";
import Banner from "../models/Banner.js";
import StoreConfig from "../models/StoreConfig.js";
import { verifyToken, requireAdmin } from "../middleware/auth.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });

if (process.env.CLOUDINARY_CLOUD_NAME) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

router.use(verifyToken, requireAdmin);

// Upload image to Cloudinary
router.post("/upload", upload.array("images", 6), async (req, res) => {
  try {
    if (!process.env.CLOUDINARY_CLOUD_NAME) {
      return res.status(400).json({ success: false, message: "Cloudinary not configured" });
    }
    const urls = await Promise.all(
      (req.files || []).map(
        (file) =>
          new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream({ folder: "ecommerce" }, (err, result) => {
              if (err) reject(err);
              else resolve(result.secure_url);
            });
            stream.end(file.buffer);
          })
      )
    );
    res.json({ success: true, urls });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Product CRUD
router.post("/products", async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ success: true, product });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

router.put("/products/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, product });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

router.delete("/products/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: "Product deleted" });
});

// Orders list
router.get("/orders", async (_req, res) => {
  const orders = await Order.find().sort({ date: -1 }).limit(100);
  res.json({ success: true, orders });
});

// Users list
router.get("/users", async (_req, res) => {
  const users = await User.find().select("-password -otpCode -resetToken -refreshTokens").sort({ date: -1 });
  res.json({ success: true, users });
});

// Coupons CRUD
router.get("/coupons", async (_req, res) => {
  const coupons = await Coupon.find().sort({ createdAt: -1 });
  res.json({ success: true, coupons });
});

router.post("/coupons", async (req, res) => {
  const coupon = await Coupon.create(req.body);
  res.status(201).json({ success: true, coupon });
});

router.delete("/coupons/:id", async (req, res) => {
  await Coupon.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

// Banners CRUD
router.post("/banners", async (req, res) => {
  const banner = await Banner.create(req.body);
  res.status(201).json({ success: true, banner });
});

router.delete("/banners/:id", async (req, res) => {
  await Banner.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

// Store Config (COD fee, max order value, serviceable pincodes)
router.get("/config", async (_req, res) => {
  const config = await StoreConfig.findOneAndUpdate({ key: "default" }, {}, { upsert: true, new: true });
  res.json({ success: true, config });
});

router.put("/config", async (req, res) => {
  const config = await StoreConfig.findOneAndUpdate({ key: "default" }, req.body, { upsert: true, new: true });
  res.json({ success: true, config });
});

// Sales Analytics
router.get("/analytics", async (_req, res) => {
  const [totalOrders, paidOrders, totalUsers, totalProducts, revenueAgg] = await Promise.all([
    Order.countDocuments(),
    Order.countDocuments({ payment: true }),
    User.countDocuments(),
    Product.countDocuments(),
    Order.aggregate([
      { $match: { status: { $ne: "Cancelled" } } },
      { $group: { _id: null, revenue: { $sum: "$amount" } } },
    ]),
  ]);

  res.json({
    success: true,
    analytics: {
      totalOrders,
      paidOrders,
      totalUsers,
      totalProducts,
      totalRevenue: revenueAgg[0]?.revenue || 0,
    },
  });
});

export default router;
