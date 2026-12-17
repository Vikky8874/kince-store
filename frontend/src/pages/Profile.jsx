import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { GlassCard, GlassButton, GlassInput, GlassTabs } from "../components/glass";

const Profile = () => {
  const { user, token, setUser, setToken, showToast } = useContext(ShopContext);
  const navigate = useNavigate();
  const [tab, setTab] = useState("details");
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [dob, setDob] = useState(user?.dob ? user.dob.slice(0, 10) : "");
  const [gender, setGender] = useState(user?.gender || "");
  const [newAddr, setNewAddr] = useState({
    label: "home",
    fullName: user?.name || "",
    phone: user?.phone || "",
    line1: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [passwords, setPasswords] = useState({ currentPassword: "", newPassword: "" });

  if (!token) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <GlassCard>
          <h1 className="text-2xl font-semibold">Sign in to view your profile</h1>
          <p className="mt-2 text-sm text-slate-600">Manage addresses, orders, wishlist, and account settings.</p>
          <GlassButton className="mt-6" onClick={() => navigate("/login")}>
            Go to Login
          </GlassButton>
        </GlassCard>
      </div>
    );
  }

  const saveProfile = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ name, phone, dob, gender }),
    });
    const data = await res.json();
    if (data.success) {
      setUser(data.user);
      showToast("Profile updated", "success");
    } else {
      showToast(data.message || "Update failed", "error");
    }
  };

  const handlePinLookup = async (pin) => {
    setNewAddr((p) => ({ ...p, pincode: pin }));
    if (/^[1-9][0-9]{5}$/.test(pin)) {
      const res = await fetch(`/api/profile/pincode/${pin}`);
      const data = await res.json();
      if (data.success) {
        setNewAddr((p) => ({ ...p, city: data.city || p.city, state: data.state || p.state }));
      }
    }
  };

  const addAddress = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/profile/addresses", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(newAddr),
    });
    const data = await res.json();
    if (data.success) {
      setUser((u) => ({ ...u, addresses: data.addresses }));
      setNewAddr({ label: "home", fullName: "", phone: "", line1: "", city: "", state: "", pincode: "" });
      showToast("Address saved", "success");
    } else {
      showToast(data.message || "Invalid address", "error");
    }
  };

  const deleteAddress = async (id) => {
    const res = await fetch(`/api/profile/addresses/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (data.success) {
      setUser((u) => ({ ...u, addresses: data.addresses }));
      showToast("Address removed", "success");
    }
  };

  const changePassword = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/profile/change-password", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(passwords),
    });
    const data = await res.json();
    showToast(data.message, data.success ? "success" : "error");
    if (data.success) setPasswords({ currentPassword: "", newPassword: "" });
  };

  const deleteAccount = async () => {
    if (!window.confirm("Permanently delete your account? This cannot be undone.")) return;
    await fetch("/api/profile", { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
    localStorage.removeItem("token");
    setToken("");
    setUser(null);
    navigate("/");
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Your Account</h1>
          <p className="text-sm text-slate-600">{user?.email}</p>
        </div>
        <GlassTabs
          activeTab={tab}
          onChange={setTab}
          tabs={[
            { id: "details", label: "Profile" },
            { id: "addresses", label: "Addresses" },
            { id: "security", label: "Security" },
          ]}
        />
      </div>

      {tab === "details" && (
        <GlassCard>
          <form onSubmit={saveProfile} className="grid gap-4 md:grid-cols-2">
            <GlassInput label="Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
            <GlassInput label="Phone (+91)" value={phone} onChange={(e) => setPhone(e.target.value)} />
            <GlassInput label="Date of Birth (Optional)" type="date" value={dob} onChange={(e) => setDob(e.target.value)} />
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-600">Gender (Optional)</span>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-2.5 text-sm outline-none"
              >
                <option value="">Prefer not to say</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </label>
            <div className="md:col-span-2">
              <GlassButton type="submit">Save Changes</GlassButton>
            </div>
          </form>
        </GlassCard>
      )}

      {tab === "addresses" && (
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            {(user?.addresses || []).map((addr) => (
              <GlassCard key={addr._id}>
                <div className="flex items-start justify-between">
                  <span className="rounded-full bg-slate-900 px-2.5 py-0.5 text-xs uppercase text-white">
                    {addr.label}
                  </span>
                  <button onClick={() => deleteAddress(addr._id)} className="text-xs text-red-600 hover:underline">
                    Delete
                  </button>
                </div>
                <p className="mt-2 font-medium">{addr.fullName}</p>
                <p className="text-sm text-slate-600">
                  {addr.line1}, {addr.city}, {addr.state} - {addr.pincode}
                </p>
                <p className="text-xs text-slate-500 mt-1">{addr.phone}</p>
              </GlassCard>
            ))}
          </div>

          <GlassCard>
            <h2 className="mb-4 text-lg font-semibold">Add New Address</h2>
            <form onSubmit={addAddress} className="grid gap-4 md:grid-cols-2">
              <GlassInput
                label="Full Name"
                value={newAddr.fullName}
                onChange={(e) => setNewAddr((p) => ({ ...p, fullName: e.target.value }))}
                required
              />
              <GlassInput
                label="Phone"
                value={newAddr.phone}
                onChange={(e) => setNewAddr((p) => ({ ...p, phone: e.target.value }))}
                required
              />
              <GlassInput
                label="PIN Code (6 digits)"
                value={newAddr.pincode}
                onChange={(e) => handlePinLookup(e.target.value)}
                required
              />
              <GlassInput
                label="City"
                value={newAddr.city}
                onChange={(e) => setNewAddr((p) => ({ ...p, city: e.target.value }))}
                required
              />
              <GlassInput
                label="State"
                value={newAddr.state}
                onChange={(e) => setNewAddr((p) => ({ ...p, state: e.target.value }))}
                required
              />
              <GlassInput
                label="Street / House No."
                value={newAddr.line1}
                onChange={(e) => setNewAddr((p) => ({ ...p, line1: e.target.value }))}
                required
              />
              <div className="md:col-span-2">
                <GlassButton type="submit">Save Address</GlassButton>
              </div>
            </form>
          </GlassCard>
        </div>
      )}

      {tab === "security" && (
        <GlassCard className="space-y-6">
          <form onSubmit={changePassword} className="grid gap-4 max-w-md">
            <GlassInput
              label="Current Password"
              type="password"
              value={passwords.currentPassword}
              onChange={(e) => setPasswords((p) => ({ ...p, currentPassword: e.target.value }))}
            />
            <GlassInput
              label="New Password"
              type="password"
              value={passwords.newPassword}
              onChange={(e) => setPasswords((p) => ({ ...p, newPassword: e.target.value }))}
              required
            />
            <GlassButton type="submit">Update Password</GlassButton>
          </form>
          <div className="border-t pt-4">
            <GlassButton variant="danger" onClick={deleteAccount}>
              Delete Account
            </GlassButton>
          </div>
        </GlassCard>
      )}
    </div>
  );
};

export default Profile;
