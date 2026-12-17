import express from "express";
import PDFDocument from "pdfkit";
import Order from "../models/Order.js";
import User from "../models/User.js";
import { verifyToken, requireAdmin } from "../middleware/auth.js";

const router = express.Router();

// Place order (Cash on Delivery)
router.post("/place", verifyToken, async (req, res) => {
  try {
    const { items, amount, address } = req.body;

    if (!items || !amount || !address) {
      return res.status(400).json({ success: false, message: "Missing order details" });
    }

    const order = new Order({
      userId: req.userId,
      items,
      amount,
      address,
      paymentMethod: "COD",
      payment: false,
    });

    await order.save();

    // Clear user's cart
    await User.findByIdAndUpdate(req.userId, { cartData: {} });

    res.json({ success: true, message: "Order placed successfully", orderId: order._id });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Place order (Stripe - requires verified paymentIntentId)
router.post("/place-stripe", verifyToken, async (req, res) => {
  try {
    const { items, amount, address, paymentIntentId } = req.body;

    if (!items || !amount || !address) {
      return res.status(400).json({ success: false, message: "Missing order details" });
    }

    const order = new Order({
      userId: req.userId,
      items,
      amount,
      address,
      paymentMethod: "Stripe",
      payment: false,
      status: "Payment Pending",
      statusHistory: [{ status: "Payment Pending", note: "Awaiting server-side payment verification" }],
      paymentDetails: {
        provider: "stripe",
        paymentId: paymentIntentId || "",
        status: "pending",
      },
    });

    await order.save();

    // Clear user's cart
    await User.findByIdAndUpdate(req.userId, { cartData: {} });

    res.json({ success: true, message: "Order created; awaiting payment verification", orderId: order._id });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get user orders
router.get("/user", verifyToken, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.userId }).sort({ date: -1 });
    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get per-product order counts & active status in one request
router.get("/user/product-counts", verifyToken, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.userId }).sort({ date: -1 });
    const counts = {};
    for (const order of orders) {
      const inProgress = ["Order Placed", "Confirmed", "Packed", "Shipped", "Out for Delivery"].includes(order.status);
      for (const item of order.items || []) {
        const pid = String(item._id || "");
        if (!pid) continue;
        if (!counts[pid]) {
          counts[pid] = { count: 0, lastOrderId: order._id, lastDate: order.date, inProgress };
        }
        counts[pid].count += Number(item.quantity || 1);
        if (inProgress) counts[pid].inProgress = true;
      }
    }
    res.json({ success: true, counts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Update order status (admin only)
router.put("/status/:orderId", verifyToken, requireAdmin, async (req, res) => {
  try {
    const { status, note } = req.body;
    const order = await Order.findById(req.params.orderId);
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });

    order.status = status;
    order.statusHistory.push({ status, note: note || "" });
    if (status === "Delivered" && order.paymentMethod === "COD") {
      order.payment = true;
      order.paymentDetails.status = "paid";
    }
    await order.save();
    res.json({ success: true, message: "Order status updated", order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get single order detail
router.get("/:orderId", verifyToken, async (req, res) => {
  try {
    const order = await Order.findOne({ _id: req.params.orderId, userId: req.userId });
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });
    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Cancel order
router.post("/:orderId/cancel", verifyToken, async (req, res) => {
  try {
    const order = await Order.findOne({ _id: req.params.orderId, userId: req.userId });
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });
    if (["Shipped", "Out for Delivery", "Delivered", "Cancelled"].includes(order.status)) {
      return res.status(400).json({ success: false, message: "Order cannot be cancelled at this stage" });
    }
    order.status = "Cancelled";
    order.cancellationReason = req.body.reason || "Cancelled by customer";
    order.statusHistory.push({ status: "Cancelled", note: order.cancellationReason });
    await order.save();
    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Request return
router.post("/:orderId/return", verifyToken, async (req, res) => {
  try {
    const order = await Order.findOne({ _id: req.params.orderId, userId: req.userId });
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });
    if (order.status !== "Delivered") {
      return res.status(400).json({ success: false, message: "Only delivered orders can be returned" });
    }
    order.status = "Return Requested";
    order.returnReason = req.body.reason || "Customer requested return";
    order.statusHistory.push({ status: "Return Requested", note: order.returnReason });
    await order.save();
    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Invoice PDF
router.get("/:orderId/invoice", verifyToken, async (req, res) => {
  try {
    const order = await Order.findOne({ _id: req.params.orderId, userId: req.userId });
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename=invoice-${order._id}.pdf`);

    const doc = new PDFDocument({ margin: 40 });
    doc.pipe(res);
    doc.fontSize(20).text("TAX INVOICE", { align: "center" });
    doc.moveDown();
    doc.fontSize(10).text(`Order ID: ${order._id}`);
    doc.text(`Date: ${new Date(order.date).toLocaleDateString("en-IN")}`);
    doc.text(`Payment Method: ${order.paymentMethod} (${order.payment ? "Paid" : "Pending"})`);
    doc.moveDown();
    doc.text("Items:");
    order.items.forEach((item, idx) => {
      doc.text(`${idx + 1}. ${item.name || item._id} (${item.size || "-"}) x ${item.quantity || 1} — INR ${item.price || 0}`);
    });
    doc.moveDown();
    doc.fontSize(12).text(`Total Amount: INR ${order.amount}`, { bold: true });
    doc.end();
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;