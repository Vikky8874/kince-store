import { useContext, useState, useEffect, useRef } from "react";
import { assets } from "../assets/assets";
import { Link, NavLink } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const Navbar = () => {
  const [visible, setVisible] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [cartBounce, setCartBounce] = useState(false);
  const profileRef = useRef(null);
  const { getCartCount, user, logout } = useContext(ShopContext);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setProfileOpen(false);
    };
    const onClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const handleCartClick = () => {
    setCartBounce(true);
    setTimeout(() => setCartBounce(false), 600);
  };

  return (
    <header className="sticky top-0 z-40 mx-auto max-w-7xl px-4 pt-3 sm:px-6 lg:px-8">
      <div className="liquid-glass relative flex items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" aria-label="Go to home" className="shrink-0 transition-opacity duration-300 hover:opacity-70">
          <img src={assets.logo} className="w-24" alt="Kince" />
        </Link>

        <nav className="hidden items-center gap-7 sm:flex">
          <NavLink to="/" className={({ isActive }) => `apple-nav-link ${isActive ? "!opacity-100" : ""}`}>
            Home
          </NavLink>
          <NavLink to="/collection" className={({ isActive }) => `apple-nav-link ${isActive ? "!opacity-100" : ""}`}>
            Collection
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => `apple-nav-link ${isActive ? "!opacity-100" : ""}`}>
            About
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => `apple-nav-link ${isActive ? "!opacity-100" : ""}`}>
            Contact
          </NavLink>
        </nav>

        <div className="flex items-center gap-3 sm:gap-5">
          <button
            type="button"
            className="hidden cursor-pointer p-2 text-[#1d1d1f] opacity-80 transition-all duration-300 hover:scale-110 hover:opacity-100 sm:block"
            aria-label="Search"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>

          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileOpen((o) => !o)}
              aria-expanded={profileOpen}
              aria-haspopup="menu"
              aria-label="Account menu"
              className="relative cursor-pointer rounded-full bg-[#f5f5f7] px-3 py-2 text-[#1d1d1f] transition-all duration-200 hover:bg-[#e5e5ea]"
            >
              <svg className="h-5 w-5 fill-current text-[#1d1d1f]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>

            {profileOpen && (
              <div role="menu" className="absolute right-0 z-30 pt-3 w-52">
                <div className="liquid-glass-elevated flex w-52 flex-col gap-1 px-2 py-3">
                  {user && (
                    <div className="mb-1 border-b border-black/10 px-3 pb-2">
                      <p className="text-xs font-semibold text-[#1d1d1f]">{user.name}</p>
                      <p className="truncate text-[11px] text-[#424245]">{user.email}</p>
                    </div>
                  )}
                  <Link role="menuitem" to="/profile" onClick={() => setProfileOpen(false)} className="rounded-xl px-3 py-2 text-sm text-[#1d1d1f] hover:bg-black/5">
                    My Profile
                  </Link>
                  <Link role="menuitem" to="/orders" onClick={() => setProfileOpen(false)} className="rounded-xl px-3 py-2 text-sm text-[#1d1d1f] hover:bg-black/5">
                    My Orders
                  </Link>
                  <Link role="menuitem" to="/wishlist" onClick={() => setProfileOpen(false)} className="rounded-xl px-3 py-2 text-sm text-[#1d1d1f] hover:bg-black/5">
                    Wishlist
                  </Link>
                  <Link role="menuitem" to="/contact" onClick={() => setProfileOpen(false)} className="rounded-xl px-3 py-2 text-sm text-[#1d1d1f] hover:bg-black/5">
                    Support
                  </Link>
                  {user?.role === "admin" && (
                    <Link role="menuitem" to="/admin" onClick={() => setProfileOpen(false)} className="rounded-xl px-3 py-2 text-sm font-medium text-[#0071e3] hover:bg-black/5">
                      Admin Dashboard
                    </Link>
                  )}
                  {user ? (
                    <button
                      role="menuitem"
                      onClick={() => {
                        setProfileOpen(false);
                        logout();
                      }}
                      className="cursor-pointer rounded-xl px-3 py-2 text-left text-sm text-red-600 hover:bg-black/5"
                    >
                      Logout
                    </button>
                  ) : (
                    <Link role="menuitem" to="/login" onClick={() => setProfileOpen(false)} className="rounded-xl px-3 py-2 text-sm font-medium text-[#0071e3] hover:bg-black/5">
                      Login / Sign up
                    </Link>
                  )}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/cart"
            onClick={handleCartClick}
            className={`relative p-2 text-[#1d1d1f] opacity-80 transition-all duration-300 hover:scale-110 hover:opacity-100 ${cartBounce ? "apple-cart-bounce" : ""}`}
            aria-label="Cart"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <p className="absolute right-[-2px] top-[-2px] flex h-4 w-4 items-center justify-center rounded-full bg-[#0071e3] text-[8px] font-semibold text-white">
              {getCartCount()}
            </p>
          </Link>

          <button
            type="button"
            onClick={() => setVisible(true)}
            className="cursor-pointer p-2 text-[#1d1d1f] opacity-80 transition-all duration-300 hover:scale-110 hover:opacity-100 sm:hidden"
            aria-label="Open menu"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Sidebar menu for small screen */}
        <div
          className={`fixed top-0 right-0 bottom-0 z-50 overflow-hidden bg-white/95 backdrop-blur-xl transition-all duration-300 ${visible ? "w-full" : "w-0"}`}
        >
          <div className="flex flex-col text-[#1d1d1f]">
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="flex cursor-pointer items-center gap-4 p-4"
              aria-label="Close menu"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 19l-7-7 7-7" />
              </svg>
              <span className="text-sm font-medium">Back</span>
            </button>
          </div>
          <NavLink className="block border-b border-[#d2d2d7]/60 px-6 py-4 text-sm font-medium text-[#1d1d1f] transition-colors duration-200 hover:bg-[#f5f5f7]" to="/" onClick={() => setVisible(false)}>
            Home
          </NavLink>
          <NavLink className="block border-b border-[#d2d2d7]/60 px-6 py-4 text-sm font-medium text-[#1d1d1f] transition-colors duration-200 hover:bg-[#f5f5f7]" to="/collection" onClick={() => setVisible(false)}>
            Collection
          </NavLink>
          <NavLink className="block border-b border-[#d2d2d7]/60 px-6 py-4 text-sm font-medium text-[#1d1d1f] transition-colors duration-200 hover:bg-[#f5f5f7]" to="/about" onClick={() => setVisible(false)}>
            About
          </NavLink>
          <NavLink className="block border-b border-[#d2d2d7]/60 px-6 py-4 text-sm font-medium text-[#1d1d1f] transition-colors duration-200 hover:bg-[#f5f5f7]" to="/contact" onClick={() => setVisible(false)}>
            Contact
          </NavLink>
        </div>
      </div>
    </header>
  );
};

export default Navbar;