import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import Product from "./models/Product.js";
import Category from "./models/Category.js";
import Coupon from "./models/Coupon.js";
import Banner from "./models/Banner.js";
import StoreConfig from "./models/StoreConfig.js";

dotenv.config();

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/ecommerce");

  const adminPass = await bcrypt.hash(process.env.SEED_ADMIN_PASSWORD || "Admin@1234", 10);
  await User.findOneAndUpdate(
    { email: "admin@kincestore.in" },
    { name: "Store Admin", email: "admin@kincestore.in", password: adminPass, role: "admin", emailVerified: true, onboardingCompleted: true },
    { upsert: true }
  );

  const categories = [
    { name: "Men", slug: "men", subCategories: ["Topwear", "Bottomwear", "Winterwear"] },
    { name: "Women", slug: "women", subCategories: ["Topwear", "Bottomwear", "Winterwear"] },
    { name: "Kids", slug: "kids", subCategories: ["Topwear", "Bottomwear"] },
  ];
  for (const cat of categories) {
    await Category.findOneAndUpdate({ slug: cat.slug }, cat, { upsert: true });
  }

  const sampleProducts = [
    {
      name: "Supima Cotton Crewneck Tee",
      slug: "supima-cotton-crewneck-tee",
      description: "Ultra-soft 220 GSM combed Supima cotton t-shirt tailored for everyday comfort.",
      price: 1299,
      mrp: 1799,
      images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800"],
      category: "Men",
      subCategory: "Topwear",
      sizes: ["S", "M", "L", "XL"],
      stock: 60,
      bestseller: true,
    },
    {
      name: "Relaxed Linen Overshirt",
      slug: "relaxed-linen-overshirt",
      description: "Breathable European flax linen overshirt with corozo nut buttons.",
      price: 2499,
      mrp: 3299,
      images: ["https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800"],
      category: "Men",
      subCategory: "Topwear",
      sizes: ["M", "L", "XL"],
      stock: 35,
      bestseller: true,
    },
    {
      name: "Merino Wool Blend Trench",
      slug: "merino-wool-blend-trench",
      description: "Structured mid-length trench coat with storm flap and satin lining.",
      price: 5499,
      mrp: 6999,
      images: ["https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800"],
      category: "Women",
      subCategory: "Winterwear",
      sizes: ["S", "M", "L"],
      stock: 20,
      bestseller: true,
    },
    {
      name: "Organic Cotton Pleated Trousers",
      slug: "organic-cotton-pleated-trousers",
      description: "High-waisted wide-leg trousers in breathable organic cotton twill.",
      price: 2199,
      mrp: 2899,
      images: ["https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800"],
      category: "Women",
      subCategory: "Bottomwear",
      sizes: ["S", "M", "L", "XL"],
      stock: 45,
      bestseller: false,
    },
  ];

  for (const p of sampleProducts) {
    await Product.findOneAndUpdate({ slug: p.slug }, p, { upsert: true });
  }

  await Coupon.findOneAndUpdate(
    { code: "WELCOME10" },
    { code: "WELCOME10", type: "percent", value: 10, minOrderAmount: 999, maxDiscount: 500, isActive: true },
    { upsert: true }
  );

  await Banner.findOneAndUpdate(
    { title: "Monsoon Edit 2026" },
    {
      title: "Monsoon Edit 2026",
      subtitle: "Lightweight layers & breathable essentials",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400",
      ctaText: "Explore Collection",
      ctaLink: "/collection",
      position: "hero",
      isActive: true,
    },
    { upsert: true }
  );

  await StoreConfig.findOneAndUpdate({ key: "default" }, {}, { upsert: true });
  console.log("✅ Seed completed");
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
