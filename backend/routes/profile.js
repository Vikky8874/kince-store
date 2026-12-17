import express from "express";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { verifyToken } from "../middleware/auth.js";
import { validate } from "../middleware/errorHandler.js";
import { addressSchema, onboardingSchema, lookupPincode } from "../utils/validators.js";

const router = express.Router();

// PIN code autofill lookup
router.get("/pincode/:pin", async (req, res) => {
  const result = await lookupPincode(req.params.pin);
  if (!result) {
    return res.status(400).json({ success: false, message: "Invalid 6-digit Indian PIN code" });
  }
  res.json({ success: true, ...result });
});

// Complete onboarding
router.post("/onboarding", verifyToken, validate(onboardingSchema), async (req, res) => {
  try {
    const { name, phone, address } = req.body;
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    if (name) user.name = name;
    if (phone) {
      user.phone = phone;
      user.phoneVerified = true;
    }
    if (address) {
      user.addresses.push({ ...address, isDefault: user.addresses.length === 0 || address.isDefault });
    }
    user.onboardingCompleted = true;
    await user.save();

    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Update profile details
router.put("/", verifyToken, async (req, res) => {
  try {
    const { name, phone, avatar, dob, gender, notificationSettings } = req.body;
    const update = {};
    if (name !== undefined) update.name = name;
    if (phone !== undefined) update.phone = phone;
    if (avatar !== undefined) update.avatar = avatar;
    if (dob !== undefined) update.dob = dob || null;
    if (gender !== undefined) update.gender = gender;
    if (notificationSettings !== undefined) update.notificationSettings = notificationSettings;

    const user = await User.findByIdAndUpdate(req.userId, update, { new: true }).select(
      "-password -otpCode -resetToken -refreshTokens"
    );
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Address CRUD
router.post("/addresses", verifyToken, validate(addressSchema), async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    if (req.body.isDefault || user.addresses.length === 0) {
      user.addresses.forEach((a) => (a.isDefault = false));
      req.body.isDefault = true;
    }
    user.addresses.push(req.body);
    await user.save();
    res.json({ success: true, addresses: user.addresses });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.put("/addresses/:addressId", verifyToken, validate(addressSchema), async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    const addr = user.addresses.id(req.params.addressId);
    if (!addr) return res.status(404).json({ success: false, message: "Address not found" });

    if (req.body.isDefault) {
      user.addresses.forEach((a) => (a.isDefault = false));
    }
    Object.assign(addr, req.body);
    await user.save();
    res.json({ success: true, addresses: user.addresses });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.delete("/addresses/:addressId", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    user.addresses = user.addresses.filter((a) => String(a._id) !== req.params.addressId);
    if (user.addresses.length && !user.addresses.some((a) => a.isDefault)) {
      user.addresses[0].isDefault = true;
    }
    await user.save();
    res.json({ success: true, addresses: user.addresses });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Change password
router.post("/change-password", verifyToken, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!newPassword || newPassword.length < 6) {
      return res.status(400).json({ success: false, message: "New password must be at least 6 characters" });
    }
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    if (user.password) {
      const ok = await bcrypt.compare(currentPassword || "", user.password);
      if (!ok) return res.status(400).json({ success: false, message: "Current password is incorrect" });
    }
    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();
    res.json({ success: true, message: "Password updated" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Delete account
router.delete("/", verifyToken, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.userId);
    res.clearCookie("accessToken");
    res.clearCookie("refreshToken");
    res.json({ success: true, message: "Account deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
