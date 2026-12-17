import crypto from "crypto";
import { describe, it, expect } from "vitest";
import { RazorpayProvider } from "../services/paymentProvider.js";
import { INDIAN_PHONE_REGEX, INDIAN_PIN_REGEX } from "../utils/validators.js";

describe("RazorpayProvider & Indian Validators", () => {
  it("verifies valid Razorpay payment signature and rejects tampered ones", () => {
    process.env.RAZORPAY_KEY_SECRET = "test_secret_123";
    const provider = new RazorpayProvider();
    const orderId = "order_123";
    const paymentId = "pay_456";
    const validSig = crypto
      .createHmac("sha256", "test_secret_123")
      .update(`${orderId}|${paymentId}`)
      .digest("hex");

    expect(provider.verifySignature({ orderId, paymentId, signature: validSig })).toBe(true);
    expect(provider.verifySignature({ orderId, paymentId, signature: "0".repeat(64) })).toBe(false);
  });

  it("verifies Razorpay webhook signature", () => {
    process.env.RAZORPAY_WEBHOOK_SECRET = "wh_secret_abc";
    const provider = new RazorpayProvider();
    const rawBody = JSON.stringify({ event: "payment.captured" });
    const sig = crypto.createHmac("sha256", "wh_secret_abc").update(rawBody).digest("hex");

    expect(provider.verifyWebhookSignature(rawBody, sig)).toBe(true);
    expect(provider.verifyWebhookSignature(rawBody, "f".repeat(64))).toBe(false);
  });

  it("validates Indian phone numbers and 6-digit PIN codes", () => {
    expect(INDIAN_PHONE_REGEX.test("+919876543210")).toBe(true);
    expect(INDIAN_PHONE_REGEX.test("9876543210")).toBe(true);
    expect(INDIAN_PHONE_REGEX.test("1234567890")).toBe(false);
    expect(INDIAN_PIN_REGEX.test("560001")).toBe(true);
    expect(INDIAN_PIN_REGEX.test("060001")).toBe(false);
  });
});
