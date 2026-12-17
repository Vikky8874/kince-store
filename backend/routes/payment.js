import express from "express";
import Order from "../models/Order.js";
import Payment from "../models/Payment.js";
import User from "../models/User.js";
import StoreConfig from "../models/StoreConfig.js";
import { verifyToken, requireAdmin } from "../middleware/auth.js";
import { paymentProvider } from "../services/paymentProvider.js";

const router = express.Router();

// Create Razorpay order (UPI-first, INR)
router.post("/razorpay/create-order", verifyToken, async (req, res) => {
  try {
    const { items, amount, subtotal = 0, discount = 0, deliveryCharge = 0, gstAmount = 0, address, couponCode = "" } =
      req.body;

    if (!items?.length || !amount || amount <= 0 || !address) {
      return res.status(400).json({ success: false, message: "Invalid order details" });
    }

    const order = await Order.create({
      userId: req.userId,
      items,
      subtotal,
      discount,
      couponCode,
      deliveryCharge,
      gstAmount,
      amount,
      address,
      status: "Payment Pending",
      statusHistory: [{ status: "Payment Pending", note: "Awaiting Razorpay payment" }],
      paymentMethod: "UPI",
      payment: false,
      expiresAt: new Date(Date.now() + 15 * 60 * 1000),
      paymentDetails: { provider: "razorpay", status: "pending" },
    });

    const rpOrder = await paymentProvider.createOrder({
      amountInr: amount,
      receipt: String(order._id),
      notes: { userId: req.userId, orderId: String(order._id) },
    });

    order.paymentDetails.providerOrderId = rpOrder.id;
    await order.save();

    res.json({
      success: true,
      orderId: order._id,
      razorpayOrderId: rpOrder.id,
      amount: rpOrder.amount,
      currency: rpOrder.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Verify Razorpay payment signature
router.post("/razorpay/verify", verifyToken, async (req, res) => {
  try {
    const { orderId, razorpay_order_id, razorpay_payment_id, razorpay_signature, method = "upi", upiRrn = "" } =
      req.body;

    const valid = paymentProvider.verifySignature({
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      signature: razorpay_signature,
    });

    if (!valid) {
      return res.status(400).json({ success: false, message: "Invalid payment signature" });
    }

    const order = await Order.findOne({ _id: orderId, userId: req.userId });
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });

    if (!order.payment) {
      order.payment = true;
      order.status = "Confirmed";
      order.paymentMethod = method.toUpperCase();
      order.paymentDetails.paymentId = razorpay_payment_id;
      order.paymentDetails.method = method;
      order.paymentDetails.upiRrn = upiRrn;
      order.paymentDetails.status = "paid";
      order.statusHistory.push({ status: "Confirmed", note: `Payment verified (${method})` });
      await order.save();
      await User.findByIdAndUpdate(req.userId, { cartData: {} });
    }

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Idempotent Razorpay Webhook (expects raw body buffer on req.rawBody or req.body)
router.post("/razorpay/webhook", async (req, res) => {
  try {
    const signature = req.headers["x-razorpay-signature"];
    const rawBody = req.rawBody || JSON.stringify(req.body);

    if (!paymentProvider.verifyWebhookSignature(rawBody, signature)) {
      return res.status(400).json({ success: false, message: "Invalid webhook signature" });
    }

    const eventId = req.headers["x-razorpay-event-id"] || `${req.body?.event}:${req.body?.payload?.payment?.entity?.id}`;
    const event = req.body?.event;
    const paymentEntity = req.body?.payload?.payment?.entity;

    if (!paymentEntity?.order_id) {
      return res.json({ success: true, ignored: true });
    }

    const order = await Order.findOne({ "paymentDetails.providerOrderId": paymentEntity.order_id });
    if (!order) return res.json({ success: true, ignored: true });

    if (order.paymentDetails.webhookEventsProcessed.includes(eventId)) {
      return res.json({ success: true, duplicate: true });
    }

    order.paymentDetails.webhookEventsProcessed.push(eventId);

    if (event === "payment.captured" && !order.payment) {
      order.payment = true;
      order.status = "Confirmed";
      order.paymentDetails.paymentId = paymentEntity.id;
      order.paymentDetails.method = paymentEntity.method || "upi";
      order.paymentDetails.upiRrn = paymentEntity.acquirer_data?.rrn || "";
      order.paymentDetails.status = "paid";
      order.statusHistory.push({ status: "Confirmed", note: "Payment captured via webhook" });
      await User.findByIdAndUpdate(order.userId, { cartData: {} });
    } else if (event === "payment.failed" && !order.payment) {
      order.paymentDetails.status = "failed";
      order.statusHistory.push({ status: order.status, note: "Payment failed via webhook" });
    }

    await order.save();
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Poll payment status
router.get("/status/:orderId", verifyToken, async (req, res) => {
  const order = await Order.findOne({ _id: req.params.orderId, userId: req.userId }).select(
    "status payment paymentMethod paymentDetails"
  );
  if (!order) return res.status(404).json({ success: false, message: "Order not found" });
  res.json({ success: true, status: order.status, payment: order.payment, paymentDetails: order.paymentDetails });
});

// Admin full/partial refund
router.post("/refund/:orderId", verifyToken, requireAdmin, async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId);
    if (!order || !order.payment || !order.paymentDetails?.paymentId) {
      return res.status(400).json({ success: false, message: "Order is not eligible for refund" });
    }
    const refundAmount = Number(req.body.amount || order.amount);
    const refund = await paymentProvider.refund(order.paymentDetails.paymentId, refundAmount);

    order.paymentDetails.refundedAmount = (order.paymentDetails.refundedAmount || 0) + refundAmount;
    order.paymentDetails.refundHistory.push({ id: refund.id, amount: refundAmount, at: new Date() });
    order.paymentDetails.status =
      order.paymentDetails.refundedAmount >= order.amount ? "refunded" : "partially_refunded";
    await order.save();

    res.json({ success: true, refund, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// COD OTP: send & verify
router.post("/cod/send-otp", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    const otpCode = String(Math.floor(100000 + Math.random() * 900000));
    user.otpCode = otpCode;
    user.otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();

    if (process.env.NODE_ENV !== "test") {
      console.log(`[COD OTP] User ${user.email} | Phone: ${req.body.phone || user.phone} | OTP: ${otpCode}`);
    }
    res.json({ success: true, message: "COD confirmation OTP sent" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post("/cod/verify-place", verifyToken, async (req, res) => {
  try {
    const { otp, items, amount, address, subtotal = 0, discount = 0, deliveryCharge = 0, gstAmount = 0, codFee = 0 } =
      req.body;

    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    if (!user.otpCode || user.otpCode !== String(otp) || !user.otpExpiresAt || user.otpExpiresAt < new Date()) {
      return res.status(400).json({ success: false, message: "Invalid or expired COD OTP" });
    }

    const config = await StoreConfig.findOne({ key: "default" });
    if (config && (!config.codEnabled || amount > config.codMaxOrderValue)) {
      return res.status(400).json({ success: false, message: "Order not eligible for Cash on Delivery" });
    }

    user.otpCode = "";
    user.otpExpiresAt = undefined;
    user.cartData = {};
    await user.save();

    const order = await Order.create({
      userId: req.userId,
      items,
      subtotal,
      discount,
      deliveryCharge,
      codFee,
      gstAmount,
      amount,
      address,
      paymentMethod: "COD",
      payment: false,
      codOtpVerified: true,
      status: "Confirmed",
      statusHistory: [{ status: "Confirmed", note: "COD order confirmed via OTP" }],
    });

    res.json({ success: true, orderId: order._id, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Demo Payment Gateway endpoint with idempotency key
router.post("/", verifyToken, async (req, res) => {
  try {
    const { orderId, method = "UPI", last4 = "", cardType = "", idempotencyKey, forceFail = false } = req.body;
    if (!orderId) return res.status(400).json({ success: false, message: "orderId is required" });

    if (idempotencyKey) {
      const existing = await Payment.findOne({ idempotencyKey });
      if (existing) return res.json({ success: true, duplicate: true, payment: existing });
    }

    const order = await Order.findOne({ _id: orderId, userId: req.userId });
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });

    const succeeded = !forceFail;
    const payment = await Payment.create({
      orderId: order._id,
      userId: req.userId,
      method: String(method).toUpperCase(),
      amount: order.amount,
      status: succeeded ? "Success" : "Failed",
      transactionId: `DEMO_TXN_${Date.now()}`,
      last4: String(last4).slice(-4),
      cardType,
      idempotencyKey,
      failureReason: succeeded ? "" : "Simulated payment failure",
    });

    if (succeeded) {
      order.payment = true;
      order.status = "Confirmed";
      order.statusHistory.push({ status: "Confirmed", note: `Demo ${method} payment succeeded` });
      await order.save();
    }

    res.json({ success: succeeded, payment, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post("/:id/retry", verifyToken, async (req, res) => {
  try {
    const payment = await Payment.findOne({ _id: req.params.id, userId: req.userId });
    if (!payment) return res.status(404).json({ success: false, message: "Payment not found" });
    payment.status = "Success";
    payment.failureReason = "";
    payment.transactionId = `DEMO_RETRY_${Date.now()}`;
    await payment.save();
    await Order.findByIdAndUpdate(payment.orderId, { payment: true, status: "Confirmed" });
    res.json({ success: true, payment });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
