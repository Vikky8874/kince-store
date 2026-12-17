import express from "express";
import Supplier from "../models/Supplier.js";
import PurchaseOrder from "../models/PurchaseOrder.js";
import Shipment from "../models/Shipment.js";
import StockMovement from "../models/StockMovement.js";
import Product from "../models/Product.js";
import { verifyToken, requireAdmin } from "../middleware/auth.js";

const router = express.Router();

// Public/customer shipment tracking
router.get("/shipments/:orderId", verifyToken, async (req, res) => {
  const shipment = await Shipment.findOne({ orderId: req.params.orderId });
  if (!shipment) return res.status(404).json({ success: false, message: "Shipment not found" });
  res.json({ success: true, shipment });
});

router.use(verifyToken, requireAdmin);

router.get("/suppliers", async (_req, res) => {
  res.json({ success: true, suppliers: await Supplier.find().sort({ name: 1 }) });
});

router.post("/suppliers", async (req, res) => {
  const supplier = await Supplier.create(req.body);
  res.status(201).json({ success: true, supplier });
});

// Auto-generate draft POs for low-stock products
router.post("/purchase-orders/auto-draft", async (req, res) => {
  const reorderLevel = Number(req.body?.reorderLevel || 10);
  const supplier = await Supplier.findOne({ isActive: true });
  if (!supplier) return res.status(400).json({ success: false, message: "No active supplier found" });

  const lowProducts = await Product.find({ stock: { $lte: reorderLevel }, isActive: true });
  const created = [];
  for (const p of lowProducts) {
    const po = await PurchaseOrder.create({
      supplierId: supplier._id,
      productId: p._id,
      quantity: 50,
      status: "Draft",
      notes: `Auto-drafted: stock (${p.stock}) <= reorder level (${reorderLevel})`,
    });
    created.push(po);
  }
  res.json({ success: true, createdCount: created.length, purchaseOrders: created });
});

router.get("/purchase-orders", async (_req, res) => {
  const pos = await PurchaseOrder.find().populate("supplierId productId").sort({ createdAt: -1 });
  res.json({ success: true, purchaseOrders: pos });
});

router.post("/shipments", async (req, res) => {
  const { orderId, carrier, trackingNumber, status, location } = req.body;
  const shipment = await Shipment.findOneAndUpdate(
    { orderId },
    {
      carrier: carrier || "Delhivery",
      trackingNumber: trackingNumber || `TRK${Date.now()}`,
      $push: { events: { status: status || "Dispatched", location: location || "Warehouse" } },
    },
    { upsert: true, new: true }
  );
  res.json({ success: true, shipment });
});

router.get("/stock-movements", async (_req, res) => {
  const movements = await StockMovement.find().populate("productId", "name").sort({ createdAt: -1 }).limit(100);
  res.json({ success: true, movements });
});

export default router;
