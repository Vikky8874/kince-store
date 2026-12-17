import mongoose from "mongoose";

const variantSchema = new mongoose.Schema(
  {
    size: { type: String, required: true },
    color: { type: String, default: "Default" },
    sku: { type: String, default: "" },
    stock: { type: Number, default: 25, min: 0 },
    priceDelta: { type: Number, default: 0 },
  },
  { _id: true }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, index: "text" },
    slug: { type: String, unique: true, sparse: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    mrp: { type: Number, default: 0 },
    images: { type: [String], default: [] },
    category: { type: String, required: true, index: true },
    subCategory: { type: String, default: "", index: true },
    sizes: { type: [String], default: ["S", "M", "L", "XL"] },
    variants: { type: [variantSchema], default: [] },
    stock: { type: Number, default: 50, min: 0 },
    bestseller: { type: Boolean, default: false },
    ratingAvg: { type: Number, default: 0 },
    ratingCount: { type: Number, default: 0 },
    gstRate: { type: Number, default: 12 },
    isActive: { type: Boolean, default: true },
    date: { type: Number, default: () => Date.now() },
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);
export default Product;
