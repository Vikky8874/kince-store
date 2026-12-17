# Business Requirements Document — Order-to-Cash (OTC) E-Commerce

## 1. Problem Statement
Small-to-midsize retail brands need a unified Order-to-Cash (OTC) platform that connects customer ordering, Indian UPI-first payments, inventory reservation/restoration, and fulfillment tracking across Web and iOS.

## 2. User Stories & Acceptance Criteria
- **US-1 (Customer Checkout)**: As a customer, I want to pay via UPI, Card, Net Banking, or COD with clear GST and delivery charges so that I know the exact total before paying.
  - *Acceptance*: `/api/cart/quote` returns `subtotal`, `discount`, `deliveryCharge`, `gstAmount`, `codEligible`, and `total`.
- **US-2 (Idempotent Payment Verification)**: As a system owner, I want orders marked paid only after server-side signature or webhook verification so that duplicate or spoofed requests cannot create free orders.
  - *Acceptance*: Duplicate webhook events are ignored via `webhookEventsProcessed`.
- **US-3 (Order Lifecycle & Inventory)**: As an operations admin, I want orders to move through `Placed -> Confirmed -> Packed -> Shipped -> Delivered -> Returned` with automatic stock restoration on expiry or cancellation.
  - *Acceptance*: `expireOrders` cron restores stock for unpaid orders past `expiresAt`.
