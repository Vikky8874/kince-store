# Business Requirements Document (BRD)

## 1. Objectives & Scope
Automate the end-to-end Order-to-Cash (OTC) and basic Procure-to-Pay (P2P) workflows for a multi-channel (Web + iOS) retail store.

## 2. Stakeholders
- **Customers**: Browse, pay via UPI/Card/COD, track shipments, download invoices.
- **Store Operations / Admin**: Manage inventory, fulfill orders, approve returns, export CSV/Power BI reports.
- **Suppliers**: Receive automated draft Purchase Orders when stock drops below reorder level.

## 3. Traceability Matrix

| Req ID | Requirement | Feature / Route | Test / Verification |
| :--- | :--- | :--- | :--- |
| **FR-01** | Server-side payment verification | `POST /api/payment/razorpay/verify` | `payments-auth.test.js` |
| **FR-02** | Idempotent webhook processing | `POST /api/payment/razorpay/webhook` | `payments-auth.test.js` |
| **FR-03** | Indian phone & PIN validation | `backend/utils/validators.js` | `payments-auth.test.js` |
| **FR-04** | Automated low-stock PO drafting | `POST /api/supply-chain/purchase-orders/auto-draft` | Admin API |
| **FR-05** | AI order-tracking assistant | `POST /api/ai/order-chat` | Rule-based + LLM |
