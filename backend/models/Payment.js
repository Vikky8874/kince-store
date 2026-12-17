import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    orderId: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true, index: true },
    userId: { type: String, required: true },
    method: { type: String, enum: ["CARD", "UPI", "NETBANKING", "COD"], required: true },
    amount: { type: Number, required: true },
    status: { type: String, enum: ["Pending", "Processing", "Success", "Failed"], default: "Pending" },
    transactionId: { type: String, default: "" },
    last4: { type: String, default: "" },
    cardType: { type: String, default: "" },
    idempotencyKey: { type: String, unique: true, sparse: true },
    failureReason: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("Payment", paymentSchema);
