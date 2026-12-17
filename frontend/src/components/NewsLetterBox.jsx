import { useState } from "react";

const NewsLetterBox = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <section className="py-20">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <h2 className="apple-title">
          Subscribe now & get 20% off
        </h2>
        <p className="apple-subtitle">
          Join our newsletter for exclusive offers and new collection updates.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-10 flex w-full max-w-md items-center gap-2 rounded-2xl border border-[#d2d2d7] bg-white p-2 shadow-sm transition-all duration-300 focus-within:border-[#0071e3] focus-within:ring-4 focus-within:ring-[#0071e3]/10"
        >
          <input
            className="w-full flex-1 bg-transparent px-4 py-2 text-sm outline-none placeholder:text-[#86868b]"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button
            type="submit"
            className="apple-btn shrink-0"
          >
            Subscribe
          </button>
        </form>

        {subscribed && (
          <p className="apple-fade-up mt-5 text-sm font-medium text-[#34c759]">
            ✓ Thank you for subscribing! Check your inbox for your 20% off code.
          </p>
        )}
      </div>
    </section>
  );
};

export default NewsLetterBox;