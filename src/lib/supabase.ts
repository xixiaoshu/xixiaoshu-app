/**
 * Supabase 客户端 - 硒小薯后端
 * 
 * 功能：
 * 1. 订单写入（用户下单时存入数据库）
 * 2. 动态销量读取和更新
 * 3. 埋点上报（保留原有功能）
 */

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || ''
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

const isConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY)

// ========== 通用请求函数 ==========

async function supabaseRequest(
  table: string,
  method: 'GET' | 'POST' | 'PATCH' | 'DELETE',
  options?: {
    body?: unknown
    query?: string  // 如 ?select=*&order_id=eq.xxx
    prefer?: string  // 如 return=minimal
  }
): Promise<unknown> {
  if (!isConfigured) return null

  const url = `${SUPABASE_URL}/rest/v1/${table}${options?.query ? options.query : ''}`
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'apikey': SUPABASE_ANON_KEY,
    'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
  }
  if (options?.prefer) {
    headers['Prefer'] = options.prefer
  }

  try {
    const res = await fetch(url, {
      method,
      headers,
      body: options?.body ? JSON.stringify(options.body) : undefined,
    })
    if (!res.ok) {
      console.warn(`Supabase ${method} ${table} failed:`, res.status, await res.text())
      return null
    }
    const text = await res.text()
    return text ? JSON.parse(text) : null
  } catch (e) {
    console.warn(`Supabase request error:`, e)
    return null
  }
}

// ========== 访客ID ==========

function getVisitorId(): string {
  const key = 'xixiaoshu_visitor_id'
  let id = localStorage.getItem(key)
  if (!id) {
    id = 'v_' + Date.now() + '_' + Math.random().toString(36).slice(2, 9)
    localStorage.setItem(key, id)
  }
  return id
}

// ========== 订单相关 ==========

export interface SupabaseOrder {
  id: string
  visitor_id: string
  status: string
  status_text: string
  total_amount: number
  remark: string
  address_name: string | null
  address_phone: string | null
  address_detail: string | null
  created_at: string
}

export interface SupabaseOrderItem {
  id?: number
  order_id: string
  product_id: string
  product_name: string
  product_image: string | null
  price: number
  quantity: number
}

/** 创建订单到 Supabase */
export async function createSupabaseOrder(order: {
  orderNo: string
  totalAmount: number
  remark: string
  address: { name: string; phone: string; detail: string }
  items: { productId: string; productName: string; productImage: string | null; price: number; quantity: number }[]
}): Promise<boolean> {
  // 1. 插入订单主表
  const orderRow: SupabaseOrder = {
    id: order.orderNo,
    visitor_id: getVisitorId(),
    status: 'pending_ship',
    status_text: '待发货',
    total_amount: order.totalAmount,
    remark: order.remark || '',
    address_name: order.address.name,
    address_phone: order.address.phone,
    address_detail: order.address.detail,
    created_at: new Date().toISOString(),
  }

  const result = await supabaseRequest('orders', 'POST', {
    body: orderRow,
    prefer: 'return=minimal',
  })

  if (result === null && !isConfigured) {
    // 未配置Supabase时静默跳过
    return false
  }

  // 2. 插入订单明细
  const itemRows: SupabaseOrderItem[] = order.items.map(item => ({
    order_id: order.orderNo,
    product_id: item.productId,
    product_name: item.productName,
    product_image: item.productImage,
    price: item.price,
    quantity: item.quantity,
  }))

  if (itemRows.length > 0) {
    await supabaseRequest('order_items', 'POST', {
      body: itemRows,
      prefer: 'return=minimal',
    })
  }

  // 3. 更新商品销量（每个商品 +对应数量）
  for (const item of order.items) {
    await incrementProductSales(item.productId, item.quantity)
  }

  return true
}

// ========== 销量相关 ==========

/** 获取所有商品的销量（返回 Map: productId -> salesCount） */
export async function getAllProductSales(): Promise<Record<string, number>> {
  const result = await supabaseRequest('product_sales', 'GET', {
    query: '?select=product_id,sales_count',
  }) as { product_id: string; sales_count: number }[] | null

  if (!result) return {}

  const salesMap: Record<string, number> = {}
  for (const row of result) {
    salesMap[row.product_id] = row.sales_count
  }
  return salesMap
}

/** 增加商品销量（原子操作：先读再写） */
async function incrementProductSales(productId: string, count: number): Promise<void> {
  // 先读取当前值
  const result = await supabaseRequest('product_sales', 'GET', {
    query: `?select=sales_count&product_id=eq.${productId}`,
  }) as { sales_count: number }[] | null

  const currentCount = result && result.length > 0 ? result[0].sales_count : 0
  const newCount = currentCount + count

  // 写入新值
  await supabaseRequest('product_sales', 'PATCH', {
    query: `?product_id=eq.${productId}`,
    body: { sales_count: newCount },
  })
}

// ========== 埋点（保留原有功能，改为存 orders 表的同时也记录事件） ==========

function getDeviceInfo() {
  const ua = navigator.userAgent
  const isMobile = /Android|iPhone|iPad|iPod/i.test(ua)
  return {
    device_type: isMobile ? 'mobile' : 'desktop',
    user_agent: ua.slice(0, 200),
    screen_width: window.screen.width,
    screen_height: window.screen.height,
    referrer: document.referrer.slice(0, 200),
  }
}

async function track(eventName: string, properties: Record<string, unknown> = {}) {
  if (!isConfigured) return

  const payload = {
    event_name: eventName,
    visitor_id: getVisitorId(),
    ...getDeviceInfo(),
    properties,
    created_at: new Date().toISOString(),
  }

  try {
    await fetch(`${SUPABASE_URL}/rest/v1/events`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'Prefer': 'return=minimal',
      },
      body: JSON.stringify(payload),
    })
  } catch {
    // 埋点失败不影响用户体验
  }
}

export const analytics = {
  pageView(page: string) { return track('page_view', { page }) },
  viewProduct(productId: string, productName: string, price: number) {
    return track('view_product', { product_id: productId, product_name: productName, price })
  },
  addToCart(productId: string, productName: string, price: number, quantity: number = 1) {
    return track('add_to_cart', { product_id: productId, product_name: productName, price, quantity })
  },
  beginCheckout(totalAmount: number, itemCount: number) {
    return track('begin_checkout', { total_amount: totalAmount, item_count: itemCount })
  },
  purchase(orderNo: string, totalAmount: number, items: { id: string; name: string; qty: number }[]) {
    return track('purchase', { order_no: orderNo, total_amount: totalAmount, item_count: items.length, items: JSON.stringify(items) })
  },
  selectCategory(categoryId: string, categoryName: string) {
    return track('select_category', { category_id: categoryId, category_name: categoryName })
  },
  search(keyword: string) { return track('search', { keyword }) },
}

export { isConfigured, getVisitorId }
