import crypto from "crypto";
import Razorpay from "razorpay";

/**
 * PaymentProvider interface so gateways can be swapped cleanly.
 */
export class PaymentProvider {
  async createOrder(_opts) {
    throw new Error("Not implemented");
  }
  verifySignature(_payload) {
    throw new Error("Not implemented");
  }
  verifyWebhookSignature(_rawBody, _signature) {
    throw new Error("Not implemented");
  }
  async refund(_paymentId, _amountPaise) {
    throw new Error("Not implemented");
  }
}

export class RazorpayProvider extends PaymentProvider {
  constructor() {
    super();
    this.keyId = process.env.RAZORPAY_KEY_ID || "";
    this.keySecret = process.env.RAZORPAY_KEY_SECRET || "";
    this.webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || "";
    this.client =
      this.keyId && this.keySecret
        ? new Razorpay({ key_id: this.keyId, key_secret: this.keySecret })
        : null;
  }

  async createOrder({ amountInr, receipt, notes = {} }) {
    if (!this.client) {
      throw new Error("Razorpay keys not configured in .env");
    }
    return this.client.orders.create({
      amount: Math.round(amountInr * 100),
      currency: "INR",
      receipt,
      notes,
    });
  }

  verifySignature({ orderId, paymentId, signature }) {
    if (!this.keySecret || !orderId || !paymentId || !signature) return false;
    const expected = crypto
      .createHmac("sha256", this.keySecret)
      .update(`${orderId}|${paymentId}`)
      .digest("hex");
    return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
  }

  verifyWebhookSignature(rawBody, signature) {
    if (!this.webhookSecret || !signature) return false;
    const expected = crypto
      .createHmac("sha256", this.webhookSecret)
      .update(rawBody)
      .digest("hex");
    return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
  }

  async refund(paymentId, amountInr) {
    if (!this.client) {
      throw new Error("Razorpay keys not configured in .env");
    }
    return this.client.payments.refund(paymentId, {
      amount: Math.round(amountInr * 100),
    });
  }
}

export const paymentProvider = new RazorpayProvider();
