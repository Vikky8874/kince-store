import cron from "node-cron";
import Product from "../models/Product.js";
import User from "../models/User.js";
import Order from "../models/Order.js";
import { sendMail } from "../utils/mailer.js";

export async function runDailyLowStockReport() {
  const lowStock = await Product.find({ stock: { $lte: 10 }, isActive: true }).select("name stock");
  if (!lowStock.length) return 0;
  const adminEmail = process.env.SUPPORT_EMAIL || "admin@kincestore.in";
  const lines = lowStock.map((p) => `- ${p.name}: ${p.stock} left`).join("\n");
  await sendMail({
    to: adminEmail,
    subject: `[Daily Low-Stock Alert] ${lowStock.length} products below threshold`,
    text: `The following products are low on stock:\n\n${lines}`,
  });
  return lowStock.length;
}

export async function runAbandonedCartReminders() {
  const users = await User.find({ "cartData": { $ne: {} } }).select("email name cartData");
  let sent = 0;
  for (const u of users) {
    if (u.cartData && Object.keys(u.cartData).length > 0) {
      await sendMail({
        to: u.email,
        subject: "You left items in your cart",
        text: `Hi ${u.name}, your selected items are still waiting in your cart!`,
      });
      sent++;
    }
  }
  return sent;
}

export async function cancelUnpaidOrdersAfter24h() {
  const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const res = await Order.updateMany(
    { payment: false, status: "Payment Pending", date: { $lte: cutoff } },
    { $set: { status: "Cancelled", cancellationReason: "Auto-cancelled after 24h unpaid" } }
  );
  return res.modifiedCount || 0;
}

export function startAutomations() {
  cron.schedule("0 9 * * *", () => runDailyLowStockReport().catch(() => {}));
  cron.schedule("0 18 * * *", () => runAbandonedCartReminders().catch(() => {}));
  cron.schedule("0 * * * *", () => cancelUnpaidOrdersAfter24h().catch(() => {}));
}
