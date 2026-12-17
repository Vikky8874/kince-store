import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";

const API_URL = "/api";

const LoadingSkeleton = () => (
  <div className="mx-auto max-w-3xl space-y-6 py-16">
    {[1, 2, 3].map((item) => (
      <div key={item} className="rounded-2xl border border-[#d2d2d7]/60 bg-white p-6">
        <div className="animate-shimmer mb-4 h-4 w-32 rounded" />
        <div className="animate-shimmer mb-3 h-14 w-full rounded-lg" />
        <div className="animate-shimmer h-4 w-24 rounded" />
      </div>
    ))}
  </div>
);

const statusColors = {
  "Order Placed": "bg-blue-50 text-blue-700",
  "Packing": "bg-yellow-50 text-yellow-700",
  "Shipped": "bg-purple-50 text-purple-700",
  "Out for Delivery": "bg-orange-50 text-orange-700",
  "Delivered": "bg-green-50 text-green-700",
};

const statusDotColors = {
  "Order Placed": "bg-blue-500",
  "Packing": "bg-yellow-500",
  "Shipped": "bg-purple-500",
  "Out for Delivery": "bg-orange-500",
  "Delivered": "bg-green-500",
};

const Orders = () => {
  const { token, currency } = useContext(ShopContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    fetch(`${API_URL}/order/user`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setOrders(data.orders);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [token]);

  if (!token) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <p className="apple-title !text-3xl">Please login to view your orders</p>
        <Link to="/login" className="apple-btn mt-6">
          Login
        </Link>
      </div>
    );
  }

  if (loading) {
    return <LoadingSkeleton />;
  }

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <p className="apple-title !text-3xl">No orders yet</p>
        <p className="apple-subtitle mt-2">Start shopping to see your orders here.</p>
        <Link to="/collection" className="apple-btn mt-6">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-10">
        <Title text1={"MY"} text2={"ORDERS"} />
      </div>

      <div className="flex flex-col gap-6">
        {orders.map((order) => (
          <div
            key={order._id}
            className="apple-fade-up flex flex-col gap-4 rounded-2xl border border-[#d2d2d7]/60 bg-white p-6 transition-all duration-300 hover:shadow-lg md:flex-row md:items-start"
          >
            <div className="w-full flex-1">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-[15px] font-semibold text-[#1d1d1f]">
                  Order #{order._id.slice(-8).toUpperCase()}
                </p>
                <span className="flex items-center gap-2 text-xs text-[#86868b]">
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {new Date(order.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {order.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex items-center gap-4">
                    <img className="h-16 w-16 rounded-xl object-cover" src={item.image} alt={item.name} />
                    <div className="flex-1">
                      <p className="text-[15px] font-medium text-[#1d1d1f]">{item.name}</p>
                      <p className="text-xs text-[#86868b]">
                        Size: {item.size} &times; {item.quantity}
                      </p>
                    </div>
                    <p className="text-[15px] font-semibold text-[#1d1d1f]">
                      {currency}{item.price * item.quantity}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-[15px]">
                <p className="font-semibold text-[#1d1d1f]">
                  Total: {currency}{order.amount}
                </p>
                <p className="text-[#86868b]">Payment: {order.paymentMethod}</p>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    order.payment
                      ? "bg-green-50 text-green-700"
                      : "bg-yellow-50 text-yellow-700"
                  }`}
                >
                  {order.payment ? "Paid" : "Pending"}
                </span>
              </div>
            </div>

            <div className="md:w-44">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#86868b]">
                Order Status
              </p>
              <div className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold ${statusColors[order.status] || "bg-gray-50 text-gray-700"}`}>
                <span className={`h-2 w-2 animate-pulse rounded-full ${statusDotColors[order.status] || "bg-gray-500"}`} />
                {order.status}
              </div>
              {/* Progress tracker */}
              <div className="mt-3">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#f5f5f7]">
                  <div
                    className="h-full rounded-full bg-[#34c759] transition-all duration-700"
                    style={{
                      width: order.status === "Delivered" ? "100%" :
                             order.status === "Out for Delivery" ? "80%" :
                             order.status === "Shipped" ? "60%" :
                             order.status === "Packing" ? "40%" : "20%"
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
