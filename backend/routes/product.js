import express from "express";
import Product from "../models/Product.js";
import Category from "../models/Category.js";
import Banner from "../models/Banner.js";
import Review from "../models/Review.js";
import Order from "../models/Order.js";
import User from "../models/User.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

// List products with filters, sorting, pagination
router.get("/", async (req, res) => {
  try {
    const {
      category,
      subCategory,
      search,
      minPrice,
      maxPrice,
      bestseller,
      sort = "newest",
      page = 1,
      limit = 20,
    } = req.query;

    const filter = { isActive: true };
    if (category) filter.category = category;
    if (subCategory) filter.subCategory = subCategory;
    if (bestseller === "true") filter.bestseller = true;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { category: { $regex: search, $options: "i" } },
      ];
    }

    const sortMap = {
      newest: { date: -1 },
      price_asc: { price: 1 },
      price_desc: { price: -1 },
      rating: { ratingAvg: -1 },
    };

    const skip = (Number(page) - 1) * Number(limit);
    const [products, total] = await Promise.all([
      Product.find(filter).sort(sortMap[sort] || sortMap.newest).skip(skip).limit(Number(limit)),
      Product.countDocuments(filter),
    ]);

    res.json({
      success: true,
      products,
      pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / Number(limit)) },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Search suggestions
router.get("/suggestions", async (req, res) => {
  try {
    const q = String(req.query.q || "").trim();
    if (!q) return res.json({ success: true, suggestions: [] });
    const products = await Product.find({
      isActive: true,
      name: { $regex: q, $options: "i" },
    })
      .select("name category price images")
      .limit(8);
    res.json({ success: true, suggestions: products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Categories & Banners
router.get("/categories", async (_req, res) => {
  const categories = await Category.find({ isActive: true }).sort({ name: 1 });
  res.json({ success: true, categories });
});

router.get("/banners", async (_req, res) => {
  const banners = await Banner.find({ isActive: true }).sort({ sortOrder: 1 });
  res.json({ success: true, banners });
});

// Product detail + related + reviews
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });

    const [related, reviews] = await Promise.all([
      Product.find({ _id: { $ne: product._id }, category: product.category, isActive: true }).limit(4),
      Review.find({ productId: product._id }).sort({ createdAt: -1 }).limit(20),
    ]);

    res.json({ success: true, product, related, reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Track recently viewed
router.post("/:id/view", verifyToken, async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.userId, {
      $pull: { recentlyViewed: req.params.id },
    });
    await User.findByIdAndUpdate(req.userId, {
      $push: { recentlyViewed: { $each: [req.params.id], $position: 0, $slice: 12 } },
    });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Add verified-buyer review
router.post("/:id/reviews", verifyToken, async (req, res) => {
  try {
    const { rating, title, comment } = req.body;
    if (!rating || !comment) {
      return res.status(400).json({ success: false, message: "Rating and comment are required" });
    }

    const hasPurchased = await Order.exists({
      userId: req.userId,
      "items._id": req.params.id,
      status: { $in: ["Delivered", "Confirmed", "Packed", "Shipped", "Out for Delivery"] },
    });
    if (!hasPurchased) {
      return res.status(403).json({ success: false, message: "Only verified buyers can review this product" });
    }

    const user = await User.findById(req.userId).select("name");
    const review = await Review.findOneAndUpdate(
      { productId: req.params.id, userId: req.userId },
      { rating: Number(rating), title: title || "", comment, userName: user?.name || "Customer", verifiedPurchase: true },
      { upsert: true, new: true }
    );

    const stats = await Review.aggregate([
      { $match: { productId: review.productId } },
      { $group: { _id: "$productId", avg: { $avg: "$rating" }, count: { $sum: 1 } } },
    ]);
    if (stats[0]) {
      await Product.findByIdAndUpdate(req.params.id, {
        ratingAvg: Math.round(stats[0].avg * 10) / 10,
        ratingCount: stats[0].count,
      });
    }

    res.json({ success: true, review });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
