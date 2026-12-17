import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { GlassCard, GlassButton, GlassInput } from "../components/glass";

const Onboarding = () => {
  const { user, token, setUser, showToast } = useContext(ShopContext);
  const navigate = useNavigate();
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState("");
  const [pincode, setPincode] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [line1, setLine1] = useState("");

  const handlePin = async (val) => {
    setPincode(val);
    if (/^[1-9][0-9]{5}$/.test(val)) {
      const res = await fetch(`/api/profile/pincode/${val}`);
      const data = await res.json();
      if (data.success) {
        setCity(data.city || "");
        setState(data.state || "");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name,
      phone,
      ...(line1 && pincode ? { address: { label: "home", fullName: name, phone, line1, city, state, pincode, isDefault: true } } : {}),
    };
    const res = await fetch("/api/profile/onboarding", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (data.success) {
      setUser(data.user);
      showToast("Welcome aboard!", "success");
      navigate("/");
    } else {
      showToast(data.message || "Please check your details", "error");
    }
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-16">
      <GlassCard elevated>
        <h1 className="text-2xl font-bold">Quick Setup</h1>
        <p className="mt-1 text-sm text-slate-600">Add your phone and delivery address for faster checkout.</p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <GlassInput label="Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <GlassInput label="Indian Mobile Number" placeholder="9876543210" value={phone} onChange={(e) => setPhone(e.target.value)} required />
          <div className="grid grid-cols-2 gap-3">
            <GlassInput label="PIN Code (Optional)" value={pincode} onChange={(e) => handlePin(e.target.value)} />
            <GlassInput label="City" value={city} onChange={(e) => setCity(e.target.value)} />
          </div>
          <GlassInput label="State" value={state} onChange={(e) => setState(e.target.value)} />
          <GlassInput label="Address Line (Optional)" value={line1} onChange={(e) => setLine1(e.target.value)} />
          <div className="flex items-center justify-between pt-2">
            <button type="button" onClick={() => navigate("/")} className="text-sm text-slate-500 hover:underline">
              Skip for now
            </button>
            <GlassButton type="submit">Continue</GlassButton>
          </div>
        </form>
      </GlassCard>
    </div>
  );
};

export default Onboarding;
