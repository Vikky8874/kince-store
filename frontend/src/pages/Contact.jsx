import { useState, useContext } from "react";
import { useSearchParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { GlassCard, GlassButton, GlassInput } from "../components/glass";

const Contact = () => {
  const [params] = useSearchParams();
  const { showToast } = useContext(ShopContext);
  const supportEmail = import.meta.env.VITE_SUPPORT_EMAIL || "";
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: params.get("orderId") ? `Help with Order #${params.get("orderId").slice(-6).toUpperCase()}` : "",
    message: "",
    orderId: params.get("orderId") || "",
    website: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/support", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (data.success) {
      setSent(true);
      showToast(data.message, "success");
    } else {
      showToast(data.message || "Could not send message", "error");
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#1d1d1f]">Contact &amp; Support</h1>
        <p className="mt-1 text-sm text-[#424245]">Questions about an order or this portfolio project? Send a message below.</p>
      </div>

      <GlassCard elevated>
        {sent ? (
          <div className="py-6 text-center space-y-2">
            <p className="text-lg font-semibold text-[#1d1d1f]">Message Sent</p>
            <p className="text-sm text-[#424245]">Thank you for reaching out. We will reply shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              value={form.website}
              onChange={(e) => setForm((p) => ({ ...p, website: e.target.value }))}
            />
            <GlassInput label="Your Name" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} required />
            <GlassInput label="Your Email" type="email" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} required />
            <GlassInput label="Subject" value={form.subject} onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))} required />
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#424245]">Message</span>
              <textarea
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                className="w-full rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-2.5 text-sm text-[#1d1d1f] outline-none focus:border-[#0071e3]"
              />
            </label>
            <div className="flex flex-wrap items-center justify-between gap-3">
              {supportEmail && (
                <a href={`mailto:${supportEmail}`} className="text-xs font-medium text-[#0071e3] hover:underline">
                  Or email directly
                </a>
              )}
              <GlassButton type="submit">Send Message</GlassButton>
            </div>
          </form>
        )}
      </GlassCard>
    </div>
  );
};

export default Contact;
