/**
 * Supabase 客户端配置
 * 
 * 使用前请替换下方的 SUPABASE_URL 和 SUPABASE_ANON_KEY
 * 这两个值可以在 Supabase 控制台 → Settings → API 中找到
 */

// ============================================================
// ⚠️ 请将下方两个值替换为你的 Supabase 项目信息
// ============================================================
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || ''
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || ''
// ============================================================

// 是否已配置Supabase（未配置时跳过上报，不影响正常使用）
const isConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY)

// 生成唯一访客ID（存储在localStorage，同一设备复用）
function getVisitorId(): string {
  const key = 'xixiaoshu_visitor_id'
  let id = localStorage.getItem(key)
  if (!id) {
    id = 'v_' + Date.now() + '_' + Math.random().toString(36).slice(2, 9)
    localStorage.setItem(key, id)
  }
  return id
}

// 获取设备信息
function getDeviceInfo() {
  const ua = navigator.userAgent
  const isMobile = /Android|iPhone|iPad|iPod/i.test(ua)
  return {
    device_type: isMobile ? 'mobile' : 'desktop',
    user_agent: ua.slice(0, 200), // 截断防止过长
    screen_width: window.screen.width,
    screen_height: window.screen.height,
    referrer: document.referrer.slice(0, 200),
  }
}

// ========== 核心上报函数 ==========

async function track(eventName: string, properties: Record<string, unknown> = {}) {
  if (!isConfigured) return // 未配置时静默跳过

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
    // 埋点失败不影响用户体验，静默处理
  }
}

// ========== 业务埋点方法 ==========

export const analytics = {
  /** 页面访问 */
  pageView(page: string) {
    return track('page_view', { page })
  },

  /** 商品点击/查看详情 */
  viewProduct(productId: string, productName: string, price: number) {
    return track('view_product', { product_id: productId, product_name: productName, price })
  },

  /** 加入购物车 */
  addToCart(productId: string, productName: string, price: number, quantity: number = 1) {
    return track('add_to_cart', { product_id: productId, product_name: productName, price, quantity })
  },

  /** 开始结算（进入订单确认页） */
  beginCheckout(totalAmount: number, itemCount: number) {
    return track('begin_checkout', { total_amount: totalAmount, item_count: itemCount })
  },

  /** 提交订单 */
  purchase(orderNo: string, totalAmount: number, items: { id: string; name: string; qty: number }[]) {
    return track('purchase', {
      order_no: orderNo,
      total_amount: totalAmount,
      item_count: items.length,
      items: JSON.stringify(items),
    })
  },

  /** 分类页筛选 */
  selectCategory(categoryId: string, categoryName: string) {
    return track('select_category', { category_id: categoryId, category_name: categoryName })
  },

  /** 搜索（如果后续加搜索功能） */
  search(keyword: string) {
    return track('search', { keyword })
  },
}

export { isConfigured }
