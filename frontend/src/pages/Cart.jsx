import { useContext } from "react";
import { Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import Title from "../components/Title";
import useReveal from "../hooks/useReveal";

const Cart = () => {
  const { getCartItems, updateQuantity, getCartAmount, currency, delivery_fee, clearCart } =
    useContext(ShopContext);

  const cartItems = getCartItems();
  const subtotal = getCartAmount();
  const total = subtotal + delivery_fee;
  const summaryRef = useReveal();

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <p className="apple-title !text-3xl">Your cart is empty</p>
        <Link to="/collection" className="apple-btn mt-6">
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-10">
        <Title text1={"Your"} text2={"Cart"} />
      </div>

      <div className="flex flex-col gap-4">
        {/* Cart Items */}
        {cartItems.map((item, index) => (
          <div
            key={index}
            className="apple-fade-up grid grid-cols-[4fr_0.5fr_0.5fr] items-center gap-4 rounded-2xl border border-[#d2d2d7]/60 bg-white p-4 text-[#1d1d1f] transition-all duration-300 hover:shadow-md sm:grid-cols-[4fr_2fr_0.5fr]"
          >
            <div className="flex items-start gap-6">
              <img className="h-24 w-20 rounded-xl object-cover" src={item.image} alt={item.name} />
              <div>
                <p className="text-sm font-semibold text-[#1d1d1f] sm:text-lg">{item.name}</p>
                <div className="mt-2 flex items-center gap-5">
                  <p className="text-sm font-medium text-[#86868b]">
                    {currency}
                    {item.price}
                  </p>
                  <p className="rounded-full border border-[#d2d2d7]/60 bg-[#f5f5f7] px-3 py-1 text-xs font-medium text-[#1d1d1f]">
                    {item.size}
                  </p>
                </div>
              </div>
            </div>
            <input
              onChange={(e) =>
                updateQuantity(item._id, item.size, Number(e.target.value))
              }
              min={1}
              defaultValue={item.quantity}
              type="number"
              className="apple-input max-w-16 text-center sm:max-w-20"
            />
            <img
              onClick={() => updateQuantity(item._id, item.size, 0)}
              className="mr-4 w-4 cursor-pointer opacity-50 transition-all duration-300 hover:scale-110 hover:opacity-100 sm:w-5"
              src={assets.bin_icon}
              alt="Remove"
            />
          </div>
        ))}
      </div>

      {/* Summary */}
      <div ref={summaryRef} className="reveal my-20 flex flex-col justify-end">
        <div className="w-full sm:w-[450px]">
          <div className="my-2">
            <Title text1={"Cart"} text2={"Totals"} />
          </div>
          <div className="rounded-2xl border border-[#d2d2d7]/60 bg-[#f5f5f7] p-6">
            <div className="flex justify-between text-sm text-[#86868b]">
              <p>Subtotal</p>
              <p>
                {currency}
                {subtotal}
              </p>
            </div>
            <div className="my-3 border-t border-[#d2d2d7]/60" />
            <div className="flex justify-between text-sm text-[#86868b]">
              <p>Delivery Fee</p>
              <p>
                {currency}
                {delivery_fee}
              </p>
            </div>
            <div className="my-3 border-t border-[#d2d2d7]/60" />
            <div className="flex justify-between text-base font-semibold text-[#1d1d1f]">
              <p>Total</p>
              <p>
                {currency}
                {total}
              </p>
            </div>
          </div>
          <div className="mt-8 flex gap-4">
            <button
              onClick={clearCart}
              className="apple-btn-outline flex-1 !py-3"
            >
              Clear Cart
            </button>
            <Link to="/place-order" className="apple-btn flex-1 !py-3 text-center">
              Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;