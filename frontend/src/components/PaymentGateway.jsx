import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { GlassCard, GlassButton, GlassInput, GlassTabs } from "./glass";

const STEPS = ["Cart", "Address", "Payment", "Confirmation"];

export function luhnCheck(num) {
  const digits = String(num).replace(/\D/g, "");
  if (digits.length < 13 || digits.length > 19) return false;
  let sum = 0;
  let alt = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = parseInt(digits[i], 10);
    if (alt) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    alt = !alt;
  }
  return sum % 10 === 0;
}

const PaymentGateway = ({ amount = 0, onSuccess, onCancel }) => {
  const [method, setMethod] = useState("upi");
  const [status, setStatus] = useState("pending"); // pending | processing | success | failed
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [card, setCard] = useState({ number: "", expiry: "", cvv: "" });
  const [bank, setBank] = useState("HDFC Bank (Demo)");
  const [cardError, setCardError] = useState("");

  useEffect(() => {
    const payload = `upi://pay?pa=demo@upi&pn=Demo%20Store&am=${Number(amount).toFixed(2)}&cu=INR`;
    QRCode.toDataURL(payload, { width: 180, margin: 1 })
      .then(setQrDataUrl)
      .catch(() => {});
  }, [amount]);

  const simulatePayment = (outcome) => {
    if (method === "card" && outcome === "success") {
      if (!luhnCheck(card.number)) {
        setCardError("Invalid card number (failed Luhn check)");
        return;
      }
      if (!/^\d{2}\/\d{2}$/.test(card.expiry) || !/^\d{3,4}$/.test(card.cvv)) {
        setCardError("Enter valid MM/YY expiry and 3-4 digit CVV");
        return;
      }
    }
    setCardError("");
    setStatus("processing");
    setTimeout(() => {
      if (outcome === "success") {
        setStatus("success");
        onSuccess?.({
          method: method.toUpperCase(),
          transactionId: `DEMO_${Date.now()}`,
          status: "paid",
        });
      } else {
        setStatus("failed");
      }
    }, 900);
  };

  return (
    <GlassCard elevated className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-800">
          Demo mode: no real payment is processed
        </span>
        <span className="text-sm font-bold text-[#1d1d1f]">Total: ₹{amount}</span>
      </div>

      {/* Progress Stepper */}
      <div className="grid grid-cols-4 gap-2 text-center text-xs font-medium">
        {STEPS.map((s, idx) => (
          <div
            key={s}
            className={`rounded-xl py-1.5 ${
              idx <= 2 ? "bg-[#0071e3] text-white" : "bg-slate-100 text-slate-500"
            }`}
          >
            {s}
          </div>
        ))}
      </div>

      <GlassTabs
        activeTab={method}
        onChange={setMethod}
        tabs={[
          { id: "upi", label: "UPI QR" },
          { id: "card", label: "Card" },
          { id: "netbanking", label: "Net Banking" },
          { id: "cod", label: "COD" },
        ]}
      />

      {method === "upi" && (
        <div className="flex flex-col items-center gap-2 rounded-2xl bg-white/70 p-4 text-center">
          {qrDataUrl && <img src={qrDataUrl} alt="Demo UPI QR Code" className="h-44 w-44 rounded-xl" />}
          <p className="text-xs text-[#424245]">Scan with any UPI app (Demo payload: demo@upi)</p>
        </div>
      )}

      {method === "card" && (
        <div className="space-y-3">
          <GlassInput
            label="Card Number"
            placeholder="4242 4242 4242 4242"
            value={card.number}
            onChange={(e) => setCard((p) => ({ ...p, number: e.target.value }))}
          />
          <div className="grid grid-cols-2 gap-3">
            <GlassInput
              label="Expiry (MM/YY)"
              placeholder="12/28"
              value={card.expiry}
              onChange={(e) => setCard((p) => ({ ...p, expiry: e.target.value }))}
            />
            <GlassInput
              label="CVV"
              type="password"
              placeholder="123"
              value={card.cvv}
              onChange={(e) => setCard((p) => ({ ...p, cvv: e.target.value }))}
            />
          </div>
          {cardError && <p className="text-xs text-red-600">{cardError}</p>}
        </div>
      )}

      {method === "netbanking" && (
        <label className="block space-y-1.5">
          <span className="text-xs font-medium text-[#424245]">Select Bank (Demo)</span>
          <select
            value={bank}
            onChange={(e) => setBank(e.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm"
          >
            <option>HDFC Bank (Demo)</option>
            <option>ICICI Bank (Demo)</option>
            <option>State Bank of India (Demo)</option>
            <option>Axis Bank (Demo)</option>
          </select>
        </label>
      )}

      {method === "cod" && (
        <p className="rounded-2xl bg-white/70 p-3 text-xs text-[#424245]">
          Pay with cash or UPI on delivery. OTP verification is simulated in demo mode.
        </p>
      )}

      {status === "processing" && <p className="text-center text-sm font-medium text-[#0071e3]">Processing payment...</p>}
      {status === "failed" && (
        <p className="text-center text-sm font-medium text-red-600">Simulated payment failed. Please retry.</p>
      )}

      <div className="flex flex-wrap justify-between gap-2 pt-2">
        {onCancel && (
          <GlassButton variant="secondary" onClick={onCancel} disabled={status === "processing"}>
            Back
          </GlassButton>
        )}
        <div className="flex gap-2">
          <GlassButton variant="danger" onClick={() => simulatePayment("failed")} disabled={status === "processing"}>
            Simulate Failure
          </GlassButton>
          <GlassButton onClick={() => simulatePayment("success")} disabled={status === "processing"}>
            {status === "processing" ? "Processing..." : "Simulate Success"}
          </GlassButton>
        </div>
      </div>
    </GlassCard>
  );
};

export default PaymentGateway;
