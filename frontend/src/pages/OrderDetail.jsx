import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { GlassCard, GlassButton } from "../components/glass";

const TIMELINE = ["Order Placed", "Confirmed", "Packed", "Shipped", "Out for Delivery", "Delivered"];

const OrderDetail = () => {
  const { orderId } = useParams();
  const { token, showToast } = useContext(ShopContext);
  const [order, setOrder] = useState(null);

  useEffect(() => {
    if (!token || !orderId) return;
    fetch(`/api/order/${orderId}`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((d) => d.success && setOrder(d.order))
      .catch(() => {});
  }, [token, orderId]);

  const cancelOrder = async () => {
    const res = await fetch(`/api/order/${orderId}/cancel`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ reason: "Cancelled by customer" }),
    });
    const data = await res.json();
    if (data.success) {
      setOrder(data.order);
      showToast("Order cancelled", "success");
    } else {
      showToast(data.message, "error");
    }
  };

  if (!order) return <div className="mx-auto max-w-3xl px-4 py-16 text-center">Loading order...</div>;

  const activeIdx = TIMELINE.indexOf(order.status);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 space-y-6">
      <GlassCard>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Order #{order._id.slice(-6).toUpperCase()}</h1>
            <p className="text-sm text-slate-600">
              {order.paymentMethod} • {order.payment ? "Paid" : "Payment Pending"} • ₹{order.amount}
            </p>
          </div>
          <div className="flex gap-2">
            <a href={`/api/order/${order._id}/invoice`} target="_blank" rel="noreferrer">
              <GlassButton variant="secondary">Download Invoice</GlassButton>
            </a>
            <a href={`/contact?orderId=${order._id}`}>
              <GlassButton variant="secondary">Need Help?</GlassButton>
            </a>
            {!["Shipped", "Out for Delivery", "Delivered", "Cancelled"].includes(order.status) && (
              <GlassButton variant="danger" onClick={cancelOrder}>
                Cancel Order
              </GlassButton>
            )}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {TIMELINE.map((step, idx) => (
            <div
              key={step}
              className={`rounded-2xl p-2 text-center text-xs font-medium ${
                idx <= activeIdx ? "bg-[#0071e3] text-white" : "bg-slate-100 text-slate-500"
              }`}
            >
              {step}
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};

export default OrderDetail;
