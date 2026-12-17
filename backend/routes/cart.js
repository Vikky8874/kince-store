import express from "express";
import User from "../models/User.js";
import Coupon from "../models/Coupon.js";
import StoreConfig from "../models/StoreConfig.js";
import { verifyToken } from "../middleware/auth.js";
import { INDIAN_PIN_REGEX } from "../utils/validators.js";

const router = express.Router();

// Get user cart
router.get("/", verifyToken, async (req, res) => {
  const user = await User.findById(req.userId).select("cartData");
  res.json({ success: true, cartData: user?.cartData || {} });
});

// Update cart item
router.post("/update", verifyToken, async (req, res) => {
  try {
    const { itemId, size, quantity } = req.body;
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    const cartData = { ...(user.cartData || {}) };
    if (!cartData[itemId]) cartData[itemId] = {};
    if (quantity <= 0) {
      delete cartData[itemId][size];
      if (Object.keys(cartData[itemId]).length === 0) delete cartData[itemId];
    } else {
      cartData[itemId][size] = quantity;
    }

    user.cartData = cartData;
    user.markModified("cartData");
    await user.save();
    res.json({ success: true, cartData });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Merge guest cart on login
router.post("/merge", verifyToken, async (req, res) => {
  try {
    const { guestCart = {} } = req.body;
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    const merged = { ...(user.cartData || {}) };
    for (const [itemId, sizes] of Object.entries(guestCart)) {
      if (!merged[itemId]) merged[itemId] = {};
      for (const [size, qty] of Object.entries(sizes || {})) {
        merged[itemId][size] = (merged[itemId][size] || 0) + Number(qty || 0);
      }
    }

    user.cartData = merged;
    user.markModified("cartData");
    await user.save();
    res.json({ success: true, cartData: merged });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Wishlist
router.get("/wishlist", verifyToken, async (req, res) => {
  const user = await User.findById(req.userId).populate("wishlist");
  res.json({ success: true, wishlist: user?.wishlist || [] });
});

router.post("/wishlist/:productId", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    const exists = user.wishlist.some((id) => String(id) === req.params.productId);
    if (exists) {
      user.wishlist = user.wishlist.filter((id) => String(id) !== req.params.productId);
    } else {
      user.wishlist.push(req.params.productId);
    }
    await user.save();
    res.json({ success: true, added: !exists, wishlist: user.wishlist });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Validate coupon & calculate totals (delivery + GST)
router.post("/quote", async (req, res) => {
  try {
    const { subtotal = 0, couponCode, pincode, paymentMethod = "UPI" } = req.body;
    const config = (await StoreConfig.findOne({ key: "default" })) || {
      codEnabled: true,
      codFee: 49,
      codMaxOrderValue: 10000,
      freeDeliveryThreshold: 999,
      standardDeliveryCharge: 79,
      serviceablePincodes: [],
    };

    let serviceable = true;
    if (pincode) {
      serviceable =
        INDIAN_PIN_REGEX.test(pincode) &&
        (config.serviceablePincodes.length === 0 || config.serviceablePincodes.includes(pincode));
    }

    let discount = 0;
    let appliedCoupon = null;
    if (couponCode) {
      const coupon = await Coupon.findOne({ code: couponCode.toUpperCase(), isActive: true });
      if (
        coupon &&
        (!coupon.expiresAt || coupon.expiresAt > new Date()) &&
        subtotal >= coupon.minOrderAmount &&
        (coupon.usageLimit === 0 || coupon.usedCount < coupon.usageLimit)
      ) {
        discount = coupon.type === "percent" ? (subtotal * coupon.value) / 100 : coupon.value;
        if (coupon.maxDiscount > 0) discount = Math.min(discount, coupon.maxDiscount);
        discount = Math.round(discount);
        appliedCoupon = coupon.code;
      }
    }

    const discountedSubtotal = Math.max(0, subtotal - discount);
    const deliveryCharge = discountedSubtotal >= config.freeDeliveryThreshold ? 0 : config.standardDeliveryCharge;
    const codFee = paymentMethod === "COD" ? config.codFee : 0;
    const gstAmount = Math.round(discountedSubtotal * 0.12);
    const total = discountedSubtotal + deliveryCharge + codFee + gstAmount;

    res.json({
      success: true,
      serviceable,
      codEligible: config.codEnabled && total <= config.codMaxOrderValue && serviceable,
      subtotal,
      discount,
      appliedCoupon,
      deliveryCharge,
      codFee,
      gstAmount,
      total,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
