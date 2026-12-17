import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-[#f5f5f7]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" aria-label="Kince Home" className="inline-block transition-opacity duration-300 hover:opacity-70">
              <img className="mb-5 w-24" src={assets.logo} alt="Kince" />
            </Link>
            <p className="text-sm leading-relaxed text-[#86868b]">
              Premium fashion for every occasion. Discover curated collections
              designed for modern living, delivered with care.
            </p>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#1d1d1f]">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-[#86868b]">
              <li>
                <Link to="/" className="transition-colors duration-300 hover:text-[#1d1d1f]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors duration-300 hover:text-[#1d1d1f]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/collection" className="transition-colors duration-300 hover:text-[#1d1d1f]">
                  Collection
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors duration-300 hover:text-[#1d1d1f]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#1d1d1f]">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[#86868b]">
              <li>
                <Link to="/cart" className="transition-colors duration-300 hover:text-[#1d1d1f]">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link to="/orders" className="transition-colors duration-300 hover:text-[#1d1d1f]">
                  My Orders
                </Link>
              </li>
              <li>
                <Link to="/login" className="transition-colors duration-300 hover:text-[#1d1d1f]">
                  My Account
                </Link>
              </li>
              <li>
                <span className="cursor-pointer transition-colors duration-300 hover:text-[#1d1d1f]">
                  Privacy Policy
                </span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#1d1d1f]">
              Get In Touch
            </h3>
            <ul className="space-y-3 text-sm text-[#86868b]">
              <li className="flex items-start gap-2.5">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-[#86868b]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="leading-relaxed">
                  Gorakhpur, Uttar Pradesh
                  <br />
                  INDIA
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="h-4 w-4 shrink-0 text-[#86868b]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+918874346511" className="transition-colors duration-300 hover:text-[#1d1d1f]">
                  +91 88743 46511
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="h-4 w-4 shrink-0 text-[#86868b]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:support@kince.com" className="transition-colors duration-300 hover:text-[#1d1d1f]">
                  support@kince.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 border-t border-[#d2d2d7]/60 pt-8 text-center">
          <p className="text-xs text-[#424245]">
            © 2026 Kince Store. Designed and built by [Your Name].{" "}
            <Link to="/contact" className="font-medium text-[#0071e3] hover:underline">
              Contact the developer
            </Link>
          </p>
          <div className="mt-4 flex items-center justify-center gap-6 text-xs text-[#424245]">
            <span className="cursor-pointer transition-colors duration-300 hover:text-[#1d1d1f]">Terms</span>
            <span className="cursor-pointer transition-colors duration-300 hover:text-[#1d1d1f]">Privacy</span>
            <span className="cursor-pointer transition-colors duration-300 hover:text-[#1d1d1f]">Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer