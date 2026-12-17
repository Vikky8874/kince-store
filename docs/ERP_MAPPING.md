# ERP Mapping (SAP / Oracle Equivalents)

| App Module | Code Location | SAP S/4HANA Equivalent | Oracle Fusion Equivalent |
| :--- | :--- | :--- | :--- |
| **Order Creation** | `backend/routes/order.js` | Sales Order (`VA01`) | Order Management |
| **Payment & Invoice** | `backend/routes/payment.js` | Billing & FI-AR (`VF01`) | Receivables |
| **Shipment & Tracking** | `backend/models/Shipment.js` | Outbound Delivery (`VL01N`) | Shipping Execution |
| **Stock Movements** | `backend/models/StockMovement.js` | Material Document (`MIGO`) | Inventory Transactions |
| **Purchase Orders** | `backend/models/PurchaseOrder.js` | Purchase Order (`ME21N`) | Procurement |
| **Returns & Refunds** | `backend/routes/order.js` (`/:id/return`) | Returns Order (`RE`) | Return Material Authorization |
