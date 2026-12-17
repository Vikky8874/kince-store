import mongoose from "mongoose";

const shipmentSchema = new mongoose.Schema(
  {
    orderId: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true, unique: true },
    carrier: { type: String, default: "Delhivery" },
    trackingNumber: { type: String, required: true },
    events: [
      {
        status: { type: String, required: true },
        location: { type: String, default: "" },
        at: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Shipment", shipmentSchema);
