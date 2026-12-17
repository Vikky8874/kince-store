# SQL Equivalents for OTC Analytics

## Sample Relational Schema
```sql
CREATE TABLE orders (
  id VARCHAR(24) PRIMARY KEY,
  user_id VARCHAR(24) NOT NULL,
  status VARCHAR(32) NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP NOT NULL
);

CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id VARCHAR(24) REFERENCES orders(id),
  product_id VARCHAR(24) NOT NULL,
  quantity INT NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL
);

CREATE TABLE products (
  id VARCHAR(24) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  category VARCHAR(60) NOT NULL,
  stock INT NOT NULL
);
```

## 1. Sales by Period (Daily Revenue)
```sql
SELECT DATE(created_at) AS day, COUNT(*) AS orders, SUM(amount) AS revenue
FROM orders
WHERE status <> 'Cancelled'
GROUP BY DATE(created_at)
ORDER BY day DESC
LIMIT 30;
```

## 2. Top-Selling Products
```sql
SELECT p.name, SUM(oi.quantity) AS units_sold
FROM order_items oi
JOIN products p ON p.id = oi.product_id
GROUP BY p.name
ORDER BY units_sold DESC
LIMIT 5;
```

## 3. Return Rate (%)
```sql
SELECT
  ROUND(100.0 * SUM(CASE WHEN status IN ('Return Requested', 'Returned') THEN 1 ELSE 0 END) / NULLIF(COUNT(*), 0), 1) AS return_rate_pct
FROM orders;
```

## 4. Revenue by Category
```sql
SELECT p.category, SUM(oi.quantity * oi.unit_price) AS category_revenue
FROM order_items oi
JOIN products p ON p.id = oi.product_id
JOIN orders o ON o.id = oi.order_id
WHERE o.status <> 'Cancelled'
GROUP BY p.category
ORDER BY category_revenue DESC;
```
