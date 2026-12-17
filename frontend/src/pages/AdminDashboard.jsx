import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { GlassCard, GlassButton, GlassTabs } from "../components/glass";

const AdminDashboard = () => {
  const { token, user, showToast } = useContext(ShopContext);
  const [tab, setTab] = useState("analytics");
  const [analytics, setAnalytics] = useState(null);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!token || user?.role !== "admin") return;
    fetch("/api/admin/analytics", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((d) => d.success && setAnalytics(d.analytics))
      .catch(() => {});
    fetch("/api/admin/orders", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((d) => d.success && setOrders(d.orders || []))
      .catch(() => {});
  }, [token, user]);

  if (user?.role !== "admin") {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <GlassCard>
          <h1 className="text-xl font-semibold">Admin Access Required</h1>
          <p className="mt-2 text-sm text-slate-600">Please sign in with an admin account.</p>
        </GlassCard>
      </div>
    );
  }

  const updateStatus = async (orderId, status) => {
    const res = await fetch(`/api/order/status/${orderId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status }),
    });
    const data = await res.json();
    if (data.success) {
      setOrders((prev) => prev.map((o) => (o._id === orderId ? { ...o, status } : o)));
      showToast("Order status updated", "success");
    }
  };

  const exportCsv = () => {
    const header = "OrderID,Amount,PaymentMethod,Status,Date\n";
    const rows = orders
      .map((o) => `${o._id},${o.amount},${o.paymentMethod},${o.status},${new Date(o.date).toISOString()}`)
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "orders-export.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <div className="flex flex-wrap items-center gap-3">
          <GlassButton variant="secondary" onClick={exportCsv}>
            Export CSV
          </GlassButton>
          <GlassTabs
          activeTab={tab}
          onChange={setTab}
          tabs={[
            { id: "analytics", label: "Analytics" },
            { id: "orders", label: "Orders" },
          ]}
        />
        </div>
      </div>

      {tab === "analytics" && analytics && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <GlassCard>
            <p className="text-xs text-slate-500">Total Revenue</p>
            <p className="mt-1 text-2xl font-bold">₹{analytics.totalRevenue}</p>
          </GlassCard>
          <GlassCard>
            <p className="text-xs text-slate-500">Total Orders</p>
            <p className="mt-1 text-2xl font-bold">{analytics.totalOrders}</p>
          </GlassCard>
          <GlassCard>
            <p className="text-xs text-slate-500">Paid Orders</p>
            <p className="mt-1 text-2xl font-bold">{analytics.paidOrders}</p>
          </GlassCard>
          <GlassCard>
            <p className="text-xs text-slate-500">Customers</p>
            <p className="mt-1 text-2xl font-bold">{analytics.totalUsers}</p>
          </GlassCard>
        </div>
      )}

      {tab === "orders" && (
        <div className="space-y-3">
          {orders.map((o) => (
            <GlassCard key={o._id} className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-medium">#{o._id.slice(-6).toUpperCase()} — ₹{o.amount}</p>
                <p className="text-xs text-slate-500">{o.paymentMethod} • {o.status}</p>
              </div>
              <div className="flex gap-2">
                {["Confirmed", "Packed", "Shipped", "Delivered"].map((s) => (
                  <GlassButton
                    key={s}
                    variant={o.status === s ? "primary" : "secondary"}
                    onClick={() => updateStatus(o._id, s)}
                  >
                    {s}
                  </GlassButton>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
