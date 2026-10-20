-- ==============================================================================
-- Clothing Store Management - Supabase PostgreSQL Schema
-- Course: CSE326 Internet Programming
-- ==============================================================================

-- 1. Clothing Items Table
CREATE TABLE IF NOT EXISTS clothing_inventory (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  size VARCHAR(20) NOT NULL,
  original_price NUMERIC(10, 2) NOT NULL,
  sale_price NUMERIC(10, 2) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  min_threshold INT NOT NULL DEFAULT 5,
  supplier VARCHAR(255),
  date_added DATE DEFAULT CURRENT_DATE,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Customer Orders Table
CREATE TABLE IF NOT EXISTS clothing_orders (
  id VARCHAR(50) PRIMARY KEY,
  customer_name VARCHAR(255) NOT NULL,
  customer_phone VARCHAR(20),
  item_id BIGINT REFERENCES clothing_inventory(id) ON DELETE SET NULL,
  item_name VARCHAR(255) NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  total_price NUMERIC(10, 2) NOT NULL,
  order_date DATE DEFAULT CURRENT_DATE,
  status VARCHAR(50) DEFAULT 'Pending',
  payment_mode VARCHAR(50) DEFAULT 'Cash',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Suppliers Table
CREATE TABLE IF NOT EXISTS clothing_suppliers (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  contact_person VARCHAR(255),
  phone VARCHAR(50),
  email VARCHAR(255),
  city VARCHAR(100),
  category VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Enable Row Level Security (optional for college demo)
ALTER TABLE clothing_inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE clothing_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE clothing_suppliers ENABLE ROW LEVEL SECURITY;

-- Allow public read & write for demonstration
CREATE POLICY "Allow public all access on inventory" ON clothing_inventory FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public all access on orders" ON clothing_orders FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public all access on suppliers" ON clothing_suppliers FOR ALL USING (true) WITH CHECK (true);
