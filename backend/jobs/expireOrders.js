import cron from "node-cron";
import Order from "../models/Order.js";
import Product from "../models/Product.js";

/**
 * Expire unpaid orders past their expiresAt timestamp and restore stock.
 */
export async function expireUnpaidOrders() {
  const now = new Date();
  const expiredOrders = await Order.find({
    status: "Payment Pending",
    payment: false,
    expiresAt: { $lte: now },
  });

  for (const order of expiredOrders) {
    order.status = "Expired";
    order.paymentDetails.status = "expired";
    order.statusHistory.push({ status: "Expired", note: "Payment window timed out" });
    await order.save();

    for (const item of order.items || []) {
      if (item._id) {
        await Product.findByIdAndUpdate(item._id, { $inc: { stock: item.quantity || 1 } });
      }
    }
  }

  return expiredOrders.length;
}

export function startOrderExpiryCron() {
  return cron.schedule("*/5 * * * *", async () => {
    try {
      const count = await expireUnpaidOrders();
      if (count > 0 && process.env.NODE_ENV !== "test") {
        console.log(`[CRON] Expired ${count} unpaid orders`);
      }
    } catch (err) {
      console.error("[CRON] Order expiry error:", err.message);
    }
  });
}
