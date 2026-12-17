import mongoose from "mongoose";

const statusHistorySchema = new mongoose.Schema(
  {
    status: { type: String, required: true },
    note: { type: String, default: "" },
    at: { type: Date, default: Date.now },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true },
  items: { type: Array, required: true },
  subtotal: { type: Number, default: 0 },
  discount: { type: Number, default: 0 },
  couponCode: { type: String, default: "" },
  deliveryCharge: { type: Number, default: 0 },
  codFee: { type: Number, default: 0 },
  gstAmount: { type: Number, default: 0 },
  amount: { type: Number, required: true },
  address: { type: Object, required: true },
  status: {
    type: String,
    default: "Order Placed",
    enum: [
      "Order Placed",
      "Payment Pending",
      "Confirmed",
      "Packed",
      "Shipped",
      "Out for Delivery",
      "Delivered",
      "Cancelled",
      "Return Requested",
      "Returned",
      "Expired",
    ],
  },
  statusHistory: { type: [statusHistorySchema], default: [] },
  paymentMethod: { type: String, required: true },
  payment: { type: Boolean, default: false },
  paymentDetails: {
    provider: { type: String, default: "" },
    providerOrderId: { type: String, default: "", index: true },
    paymentId: { type: String, default: "" },
    upiRrn: { type: String, default: "" },
    method: { type: String, default: "" },
    status: { type: String, default: "pending" },
    refundedAmount: { type: Number, default: 0 },
    refundHistory: { type: Array, default: [] },
    webhookEventsProcessed: { type: [String], default: [] },
  },
  codOtpVerified: { type: Boolean, default: false },
  expiresAt: { type: Date },
  cancellationReason: { type: String, default: "" },
  returnReason: { type: String, default: "" },
  date: { type: Date, default: Date.now },
});

const Order = mongoose.model("Order", orderSchema);
export default Order;