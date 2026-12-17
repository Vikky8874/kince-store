import { Link } from "react-router-dom";
import { GlassCard } from "../components/glass";

const FAQ = () => (
  <div className="mx-auto max-w-3xl px-4 py-12 space-y-6">
    <h1 className="text-3xl font-bold text-[#1d1d1f]">FAQ &amp; Store Policies</h1>
    <GlassCard>
      <h2 className="font-semibold text-[#1d1d1f]">Shipping &amp; Delivery</h2>
      <p className="mt-1 text-sm text-[#424245]">Free delivery on orders above ₹999. Standard delivery takes 3–5 business days across India.</p>
    </GlassCard>
    <GlassCard>
      <h2 className="font-semibold text-[#1d1d1f]">Returns &amp; Refunds</h2>
      <p className="mt-1 text-sm text-[#424245]">Easy 7-day returns on unworn items with original tags. Refunds are processed to your original payment method.</p>
    </GlassCard>
    <GlassCard>
      <h2 className="font-semibold text-[#1d1d1f]">Payments (UPI &amp; COD)</h2>
      <p className="mt-1 text-sm text-[#424245]">We support UPI (GPay, PhonePe, Paytm), Cards, Netbanking via Razorpay, and Cash on Delivery with OTP verification.</p>
    </GlassCard>
    <GlassCard>
      <h2 className="font-semibold text-[#1d1d1f]">Questions about this project?</h2>
      <p className="mt-1 text-sm text-[#424245]">
        Reach out via our{" "}
        <Link to="/contact" className="font-medium text-[#0071e3] hover:underline">
          Contact &amp; Support page
        </Link>.
      </p>
    </GlassCard>
  </div>
);

export default FAQ;
