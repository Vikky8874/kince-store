import mongoose from "mongoose";

const stockMovementSchema = new mongoose.Schema(
  {
    productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true, index: true },
    type: { type: String, enum: ["inbound", "outbound", "return", "adjustment"], required: true },
    quantity: { type: Number, required: true },
    reference: { type: String, default: "" },
    performedBy: { type: String, default: "system" },
  },
  { timestamps: true }
);

export default mongoose.model("StockMovement", stockMovementSchema);
