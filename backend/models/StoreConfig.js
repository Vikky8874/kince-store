import mongoose from "mongoose";

const storeConfigSchema = new mongoose.Schema(
  {
    key: { type: String, default: "default", unique: true },
    codEnabled: { type: Boolean, default: true },
    codFee: { type: Number, default: 49 },
    codMaxOrderValue: { type: Number, default: 10000 },
    freeDeliveryThreshold: { type: Number, default: 999 },
    standardDeliveryCharge: { type: Number, default: 79 },
    serviceablePincodes: { type: [String], default: [] }, // empty = all valid 6-digit Indian PINs serviceable
  },
  { timestamps: true }
);

const StoreConfig = mongoose.model("StoreConfig", storeConfigSchema);
export default StoreConfig;
