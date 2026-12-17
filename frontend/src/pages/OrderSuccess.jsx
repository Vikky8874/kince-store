import { Link, useSearchParams } from "react-router-dom";
import { GlassCard, GlassButton } from "../components/glass";

const OrderSuccess = () => {
  const [params] = useSearchParams();
  const orderId = params.get("orderId");

  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center">
      <GlassCard elevated>
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-2xl text-emerald-600">
          ✓
        </div>
        <h1 className="text-2xl font-bold">Order Confirmed!</h1>
        <p className="mt-2 text-sm text-slate-600">
          Thank you for shopping with us.{orderId ? ` Order ID: #${orderId.slice(-6).toUpperCase()}` : ""}
        </p>
        <div className="mt-6 flex justify-center gap-3">
          {orderId && (
            <Link to={`/orders/${orderId}`}>
              <GlassButton>Track Order</GlassButton>
            </Link>
          )}
          <Link to="/collection">
            <GlassButton variant="secondary">Continue Shopping</GlassButton>
          </Link>
          {orderId && (
            <Link to={`/contact?orderId=${orderId}`}>
              <GlassButton variant="secondary">Need Help?</GlassButton>
            </Link>
          )}
        </div>
      </GlassCard>
    </div>
  );
};

export default OrderSuccess;
