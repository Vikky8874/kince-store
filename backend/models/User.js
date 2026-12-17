import mongoose from "mongoose";

const addressSchema = new mongoose.Schema(
  {
    label: { type: String, enum: ["home", "work", "other"], default: "home" },
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    line1: { type: String, required: true },
    line2: { type: String, default: "" },
    city: { type: String, required: true },
    state: { type: String, required: true },
    pincode: { type: String, required: true },
    isDefault: { type: Boolean, default: false },
  },
  { _id: true }
);

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String },
  role: { type: String, enum: ["customer", "admin"], default: "customer" },
  phone: { type: String, default: "" },
  phoneVerified: { type: Boolean, default: false },
  emailVerified: { type: Boolean, default: false },
  avatar: { type: String, default: "" },
  dob: { type: Date },
  gender: { type: String, enum: ["male", "female", "other", "prefer_not_to_say", ""], default: "" },
  addresses: { type: [addressSchema], default: [] },
  wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }],
  recentlyViewed: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }],
  notificationSettings: {
    orderUpdates: { type: Boolean, default: true },
    promotions: { type: Boolean, default: true },
    smsAlerts: { type: Boolean, default: true },
  },
  onboardingCompleted: { type: Boolean, default: false },
  googleId: { type: String, default: "" },
  appleId: { type: String, default: "" },
  otpCode: { type: String, default: "" },
  otpExpiresAt: { type: Date },
  resetToken: { type: String, default: "" },
  resetTokenExpiresAt: { type: Date },
  refreshTokens: { type: [String], default: [] },
  cartData: { type: Object, default: {} },
  date: { type: Date, default: Date.now },
});

const User = mongoose.model("User", userSchema);
export default User;