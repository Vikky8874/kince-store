import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import { assets } from "../assets/assets";

const PlaceOrder = () => {
  const { getCartItems, getCartAmount, currency, delivery_fee, placeOrder, token, user } =
    useContext(ShopContext);
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [address, setAddress] = useState({
    firstName: user?.name?.split(" ")[0] || "",
    lastName: user?.name?.split(" ")[1] || "",
    email: user?.email || "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  const cartItems = getCartItems();
  const subtotal = getCartAmount();
  const total = subtotal + delivery_fee;

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!token) {
      navigate("/login");
      return;
    }

    // Validate required fields
    const requiredFields = ["firstName", "lastName", "email", "street", "city", "state", "zipcode", "country", "phone"];
    for (const field of requiredFields) {
      if (!address[field]) {
        setError("Please fill in all delivery details");
        return;
      }
    }

    setLoading(true);
    try {
      const result = await placeOrder(address, paymentMethod);
      if (result.success) {
        navigate("/orders");
      } else {
        setError(result.message || "Failed to place order");
      }
    } catch (err) {
      setError("Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <p className="apple-title !text-3xl">Your cart is empty</p>
        <button onClick={() => navigate("/collection")} className="apple-btn mt-6">
          Shop Now
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-10 sm:flex-row sm:pt-14 min-h-[80vh]">
        {/* Delivery Information */}
        <div className="flex w-full flex-col gap-4 sm:max-w-[480px]">
          <div className="my-3">
            <Title text1={"Delivery"} text2={"Information"} />
          </div>
          <div className="flex gap-3">
            <input
              required
              name="firstName"
              value={address.firstName}
              onChange={handleChange}
              className="apple-input"
              type="text"
              placeholder="First name"
            />
            <input
              required
              name="lastName"
              value={address.lastName}
              onChange={handleChange}
              className="apple-input"
              type="text"
              placeholder="Last name"
            />
          </div>
          <input
            required
            name="email"
            value={address.email}
            onChange={handleChange}
            className="apple-input"
            type="email"
            placeholder="Email address"
          />
          <input
            required
            name="street"
            value={address.street}
            onChange={handleChange}
            className="apple-input"
            type="text"
            placeholder="Street"
          />
          <div className="flex gap-3">
            <input
              required
              name="city"
              value={address.city}
              onChange={handleChange}
              className="apple-input"
              type="text"
              placeholder="City"
            />
            <input
              required
              name="state"
              value={address.state}
              onChange={handleChange}
              className="apple-input"
              type="text"
              placeholder="State"
            />
          </div>
          <div className="flex gap-3">
            <input
              required
              name="zipcode"
              value={address.zipcode}
              onChange={handleChange}
              className="apple-input"
              type="text"
              placeholder="Zipcode"
            />
            <input
              required
              name="country"
              value={address.country}
              onChange={handleChange}
              className="apple-input"
              type="text"
              placeholder="Country"
            />
          </div>
          <input
            required
            name="phone"
            value={address.phone}
            onChange={handleChange}
            className="apple-input"
            type="tel"
            placeholder="Phone"
          />
        </div>

        {/* Order Summary */}
        <div className="w-full sm:max-w-[480px]">
          <div className="my-3">
            <Title text1={"Order"} text2={"Summary"} />
          </div>
          <div className="mt-4 flex flex-col gap-2">
            {cartItems.map((item, index) => (
              <div key={index} className="flex items-center gap-4 border-b border-[#d2d2d7]/60 py-3">
                <img className="h-16 w-16 rounded-xl object-cover" src={item.image} alt={item.name} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#1d1d1f]">{item.name}</p>
                  <p className="text-xs text-[#86868b]">
                    Size: {item.size} × {item.quantity}
                  </p>
                </div>
                <p className="text-sm font-semibold text-[#1d1d1f]">
                  {currency}
                  {item.price * item.quantity}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-3 rounded-2xl border border-[#d2d2d7]/60 bg-[#f5f5f7] p-5 text-sm">
            <div className="flex justify-between text-[#86868b]">
              <p>Subtotal</p>
              <p>
                {currency}
                {subtotal}
              </p>
            </div>
            <div className="flex justify-between text-[#86868b]">
              <p>Delivery Fee</p>
              <p>
                {currency}
                {delivery_fee}
              </p>
            </div>
            <div className="flex justify-between border-t border-[#d2d2d7]/60 pt-3 text-base font-semibold text-[#1d1d1f]">
              <p>Total</p>
              <p>
                {currency}
                {total}
              </p>
            </div>
          </div>

          {/* Payment Method */}
          <div className="mt-8">
            <p className="mb-4 text-sm font-semibold text-[#1d1d1f]">
              Payment Method
            </p>
            <div className="flex flex-col gap-3">
              <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-[#d2d2d7]/60 p-4 transition-all duration-300 hover:border-[#0071e3] has-[:checked]:border-[#0071e3] has-[:checked]:bg-[#0071e3]/5">
                <input
                  type="radio"
                  name="payment"
                  value="COD"
                  checked={paymentMethod === "COD"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="accent-[#0071e3]"
                />
                <p className="text-sm text-[#1d1d1f]">Cash on Delivery</p>
              </label>
              <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-[#d2d2d7]/60 p-4 transition-all duration-300 hover:border-[#0071e3] has-[:checked]:border-[#0071e3] has-[:checked]:bg-[#0071e3]/5">
                <input
                  type="radio"
                  name="payment"
                  value="Stripe"
                  checked={paymentMethod === "Stripe"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="accent-[#0071e3]"
                />
                <img src={assets.stripe_logo} className="h-6" alt="Stripe" />
                <p className="text-sm text-[#1d1d1f]">Pay with Card</p>
              </label>
            </div>
          </div>

          {error && <p className="mt-4 text-sm text-[#ff3b30]">{error}</p>}

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="apple-btn mt-8 w-full !py-3 disabled:opacity-50"
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrder;