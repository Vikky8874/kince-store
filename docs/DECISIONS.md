# Architecture & Design Decisions

## 1. Razorpay behind `PaymentProvider`
We wrapped Razorpay in a `PaymentProvider` interface (`backend/services/paymentProvider.js`) so the gateway can be swapped (e.g., to Cashfree or PhonePe) without touching order or checkout routes.

## 2. Idempotent Webhooks & Server-Side Verification
Orders are never marked `payment: true` from client input alone. Both `/api/payment/razorpay/verify` and `/api/payment/razorpay/webhook` verify HMAC-SHA256 signatures with `crypto.timingSafeEqual`. Processed webhook event IDs are stored on `order.paymentDetails.webhookEventsProcessed` so retries and out-of-order events are safe.

## 3. Liquid Glass Design System
`frontend/src/styles/liquid-glass.css` uses CSS custom properties for light/dark themes, `backdrop-filter: blur(20px) saturate(180%)`, thin translucent borders, and inner highlights. `@media (prefers-reduced-transparency: reduce)` and `@media (prefers-reduced-motion: reduce)` are respected.

## 4. Auth Tokens (Web vs iOS)
- **Web**: Short-lived JWT access tokens (15m) + 30d refresh tokens in `httpOnly` cookies, with Bearer header support preserved for existing flows.
- **iOS**: Tokens stored in iOS Keychain via `expo-secure-store`.
