import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { GlassCard, GlassButton } from "../components/glass";

const Wishlist = () => {
  const { token, showToast } = useContext(ShopContext);
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (!token) return;
    fetch("/api/cart/wishlist", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((d) => d.success && setItems(d.wishlist || []))
      .catch(() => {});
  }, [token]);

  const remove = async (id) => {
    const res = await fetch(`/api/cart/wishlist/${id}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (data.success) {
      setItems((prev) => prev.filter((p) => p._id !== id));
      showToast("Removed from wishlist", "success");
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold">Wishlist</h1>
      {!items.length ? (
        <GlassCard className="text-center py-12">
          <p className="text-slate-600">Your wishlist is empty.</p>
          <Link to="/collection">
            <GlassButton className="mt-4">Browse Collection</GlassButton>
          </Link>
        </GlassCard>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {items.map((p) => (
            <GlassCard key={p._id} className="flex flex-col justify-between">
              <Link to={`/product/${p._id}`}>
                <img src={p.images?.[0]} alt={p.name} className="h-56 w-full rounded-2xl object-cover" />
                <h3 className="mt-3 font-medium">{p.name}</h3>
                <p className="text-sm text-slate-600">₹{p.price}</p>
              </Link>
              <GlassButton variant="secondary" className="mt-3 w-full" onClick={() => remove(p._id)}>
                Remove
              </GlassButton>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
