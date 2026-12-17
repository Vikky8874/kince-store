# Learning Notes

- **Auth & Onboarding**: `backend/routes/auth.js`, `backend/routes/profile.js`, `frontend/src/pages/Onboarding.jsx`
- **Catalog & Reviews**: `backend/routes/product.js`, `backend/models/Product.js`, `backend/models/Review.js`
- **Cart, Coupons & GST**: `backend/routes/cart.js` (`/quote` computes discount, delivery charge, 12% GST, and COD eligibility)
- **Payments (UPI + COD OTP)**: `backend/services/paymentProvider.js`, `backend/routes/payment.js`, `backend/jobs/expireOrders.js`
- **Liquid Glass UI**: `frontend/src/styles/liquid-glass.css`, `frontend/src/components/glass/index.jsx`
- **iOS App**: `mobile/App.tsx`, `mobile/src/components/GlassTabBar.tsx`, `mobile/src/services/api.ts`
