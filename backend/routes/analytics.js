import express from "express";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { verifyToken, requireAdmin } from "../middleware/auth.js";

const router = express.Router();
router.use(verifyToken, requireAdmin);

router.get("/otc-summary", async (_req, res) => {
  try {
    const [salesByPeriod, statusCounts, returnStats, topProducts] = await Promise.all([
      Order.aggregate([
        { $match: { status: { $ne: "Cancelled" } } },
        {
          $group: {
            _id: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
            revenue: { $sum: "$amount" },
            orders: { $sum: 1 },
          },
        },
        { $sort: { _id: -1 } },
        { $limit: 30 },
      ]),
      Order.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
      Order.aggregate([
        {
          $group: {
            _id: null,
            total: { $sum: 1 },
            returned: { $sum: { $cond: [{ $in: ["$status", ["Return Requested", "Returned"]] }, 1, 0] } },
          },
        },
      ]),
      Order.aggregate([
        { $unwind: "$items" },
        { $group: { _id: "$items.name", unitsSold: { $sum: "$items.quantity" } } },
        { $sort: { unitsSold: -1 } },
        { $limit: 5 },
      ]),
    ]);

    const slowMoving = await Product.find({ isActive: true }).sort({ stock: -1 }).limit(5).select("name stock price");
    const total = returnStats[0]?.total || 0;
    const returned = returnStats[0]?.returned || 0;

    res.json({
      success: true,
      salesByPeriod,
      statusCounts,
      returnRatePercent: total ? Math.round((returned / total) * 1000) / 10 : 0,
      topProducts,
      slowMoving,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
