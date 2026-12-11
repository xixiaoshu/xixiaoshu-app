-- ============================================
-- 硒小薯 后端数据库建表 SQL
-- 在 Supabase Dashboard → SQL Editor 中执行
-- ============================================

-- 1. 订单表
CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,              -- 订单号，如 XXS2026051419301234
  visitor_id TEXT NOT NULL,         -- 访客ID，用于区分不同用户
  status TEXT NOT NULL DEFAULT 'pending_ship',  -- 订单状态
  status_text TEXT NOT NULL DEFAULT '待发货',    -- 状态中文
  total_amount DECIMAL(10,2) NOT NULL,          -- 总金额
  remark TEXT DEFAULT '',            -- 备注
  address_name TEXT,                 -- 收货人姓名
  address_phone TEXT,               -- 收货人电话
  address_detail TEXT,              -- 收货地址详情
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. 订单商品明细表
CREATE TABLE IF NOT EXISTS order_items (
  id BIGSERIAL PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,  -- 关联订单
  product_id TEXT NOT NULL,          -- 商品ID，如 reg-original
  product_name TEXT NOT NULL,        -- 商品名称
  product_image TEXT,                -- 商品图片路径
  price DECIMAL(10,2) NOT NULL,     -- 单价
  quantity INTEGER NOT NULL DEFAULT 1  -- 数量
);

-- 3. 商品销量表（用于动态已售数量）
CREATE TABLE IF NOT EXISTS product_sales (
  product_id TEXT PRIMARY KEY,      -- 商品ID
  sales_count INTEGER NOT NULL DEFAULT 0  -- 销量
);

-- 4. 插入14个商品的基础销量（初始为0，后面手动刷单时会增长）
INSERT INTO product_sales (product_id, sales_count) VALUES
  ('reg-original', 0),
  ('reg-spicy', 0),
  ('reg-honey-cheese', 0),
  ('reg-plum-yogurt', 0),
  ('gift-spring', 0),
  ('gift-summer', 0),
  ('gift-autumn', 0),
  ('gift-winter', 0),
  ('retro-pink', 0),
  ('retro-red', 0),
  ('retro-blue', 0),
  ('merch-pendant', 0),
  ('merch-keychain', 0),
  ('merch-notebook', 0),
  ('merch-badge', 0)
ON CONFLICT (product_id) DO NOTHING;

-- 5. 关闭 RLS（演示项目，简化权限，允许匿名写入）
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_sales ENABLE ROW LEVEL SECURITY;

-- 允许匿名用户读取和写入所有表
CREATE POLICY "Allow anonymous read on orders" ON orders FOR SELECT TO anon USING (true);
CREATE POLICY "Allow anonymous insert on orders" ON orders FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "Allow anonymous update on orders" ON orders FOR UPDATE TO anon USING (true);

CREATE POLICY "Allow anonymous read on order_items" ON order_items FOR SELECT TO anon USING (true);
CREATE POLICY "Allow anonymous insert on order_items" ON order_items FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "Allow anonymous read on product_sales" ON product_sales FOR SELECT TO anon USING (true);
CREATE POLICY "Allow anonymous update on product_sales" ON product_sales FOR UPDATE TO anon USING (true);

-- 6. 创建索引加速查询
CREATE INDEX IF NOT EXISTS idx_orders_visitor_id ON orders(visitor_id);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
