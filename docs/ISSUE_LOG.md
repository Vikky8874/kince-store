# Issue Log (Root Cause Analysis & Fixes)

1. **Unverified Stripe Order Placement (`order.js`)**
   - *Root Cause*: `POST /api/order/place-stripe` set `payment: true` without verifying payment.
   - *Fix*: Changed to `Payment Pending` and enforced server-side signature/webhook verification.
   - *Lesson*: Never trust client-side payment success flags.
2. **Missing Admin Role Check (`PUT /api/order/status/:orderId`)**
   - *Root Cause*: Route only checked `verifyToken`, allowing any customer to update order status.
   - *Fix*: Added `requireAdmin` middleware.
   - *Lesson*: Separate authentication (`verifyToken`) from authorization (`requireAdmin`).
3. **Liquid Glass Invisible on White Background**
   - *Root Cause*: `bg-white` root container + 80% opaque navbar hid `backdrop-filter: blur()`.
   - *Fix*: Added `.liquid-glass-canvas` radial gradients and `rgba(255,255,255,0.18)` glass tokens.
4. **iOS Safari Input Auto-Zoom**
   - *Root Cause*: Inputs < 16px trigger automatic viewport zoom on iOS Safari.
   - *Fix*: Enforced `font-size: 16px` on mobile inputs and `100dvh` layout height.
5. **Missing `about_img.png` Breaking Production Build**
   - *Root Cause*: `assets.js` imported `./about_img.png` which was missing from `src/assets/`.
   - *Fix*: Restored asset and verified `vite build` passes.
