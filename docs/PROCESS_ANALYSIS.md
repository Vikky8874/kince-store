# Process Analysis: As-Is vs To-Be Order-to-Cash (OTC)

## As-Is (Manual Process)
1. Customer places order; payment status checked manually in gateway dashboard.
2. Admin manually updates spreadsheets for stock deduction and low-stock reorders.
3. Customer emails support asking "Where is my order?".

## To-Be (Automated System)
1. **Payment**: Razorpay webhook + HMAC-SHA256 verification marks order `Confirmed` automatically.
2. **Inventory & Procurement**: `StockMovement` logs every change; `auto-draft` generates supplier POs when stock <= reorder level.
3. **Self-Service**: AI Order Chatbot (`/api/ai/order-chat`) + live tracking timeline + PDF invoice download.
