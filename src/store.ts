import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { PRODUCTS, CATEGORIES, DEFAULT_ADDRESSES } from './data';
import type { Product, Address, Order } from './data';
import { analytics, createSupabaseOrder, getAllProductSales } from './lib/supabase';

interface CartItem {
  productId: string;
  quantity: number;
}

type PageName = 
  | 'splash'
  | 'home'
  | 'category'
  | 'product_detail'
  | 'cart'
  | 'order_confirm'
  | 'payment_success'
  | 'mine'
  | 'order_list'
  | 'order_detail';


interface AppState {
  // 当前页面
  currentPage: PageName;
  pageHistory: PageName[];
  selectedProductId: string | null;
  selectedOrderId: string | null;
  activeTab: 'home' | 'category' | 'cart' | 'mine';
  activeCategoryId: string;
  activeSeriesId: string;

  // 动态销量
  salesMap: Record<string, number>;
  salesLoaded: boolean;

  // 购物车
  cart: CartItem[];
  
  // 地址
  addresses: Address[];
  
  // 订单
  orders: Order[];
  
  // 最新支付成功的订单
  lastPaidOrder: Order | null;

  // 动作
  navigate: (page: PageName, params?: { productId?: string; orderId?: string }) => void;
  goBack: () => void;
  setActiveTab: (tab: 'home' | 'category' | 'cart' | 'mine') => void;
  setActiveCategoryId: (id: string) => void;
  setActiveSeriesId: (id: string) => void;
  
  addToCart: (productId: string) => void;
  setCartItem: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartCount: () => number;
  getCartTotal: () => number;
  getCartItems: () => { product: Product; quantity: number }[];
  
  createOrder: (addressId: string, remark: string, coupon: number) => Order;
  deleteOrder: (orderId: string) => void;
  setLastPaidOrder: (order: Order) => void;

  // 销量相关
  loadSales: () => Promise<void>;
  getProductSales: (productId: string) => number;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      currentPage: 'splash',
      pageHistory: [],
      selectedProductId: null,
      selectedOrderId: null,
      activeTab: 'home',
      activeCategoryId: 'giftbox',
      activeSeriesId: 'original',
      salesMap: {},
      salesLoaded: false,
      cart: [],
      addresses: DEFAULT_ADDRESSES,
      orders: [],
      lastPaidOrder: null,

      // 加载动态销量
      loadSales: async () => {
        if (get().salesLoaded) return;
        try {
          const sales = await getAllProductSales();
          set({ salesMap: sales, salesLoaded: true });
        } catch {
          set({ salesLoaded: true });
        }
      },

      // 获取单个商品销量
      getProductSales: (productId: string) => {
        const map = get().salesMap;
        return map[productId] ?? 0;
      },

      navigate: (page, params) => {
        analytics.pageView(page);
        if (page === 'product_detail' && params?.productId) {
          const product = PRODUCTS.find(p => p.id === params.productId);
          if (product) analytics.viewProduct(product.id, product.name, product.price);
        }
        if (page === 'order_confirm') {
          const total = get().getCartTotal();
          const count = get().getCartCount();
          analytics.beginCheckout(total, count);
        }
        set(state => ({
          currentPage: page,
          pageHistory: [...state.pageHistory, state.currentPage],
          selectedProductId: params?.productId ?? state.selectedProductId,
          selectedOrderId: params?.orderId ?? state.selectedOrderId,
        }));
      },

      goBack: () => {
        const history = get().pageHistory;
        if (history.length === 0) return;
        const prev = history[history.length - 1];
        set(state => ({
          currentPage: prev,
          pageHistory: state.pageHistory.slice(0, -1),
        }));
      },

      setActiveTab: (tab) => {
        const pageMap = { home: 'home', category: 'category', cart: 'cart', mine: 'mine' } as const;
        analytics.pageView(tab);
        set({ activeTab: tab, currentPage: pageMap[tab], pageHistory: [] });
      },

      setActiveCategoryId: (id) => {
        const cat = CATEGORIES.find(c => c.id === id);
        if (cat) analytics.selectCategory(id, cat.name);
        set({ activeCategoryId: id });
      },

      setActiveSeriesId: (id) => {
        set({ activeSeriesId: id });
      },

      addToCart: (productId) => {
        const product = PRODUCTS.find(p => p.id === productId);
        if (product) analytics.addToCart(product.id, product.name, product.price);
        
        set(state => {
          const existing = state.cart.find(i => i.productId === productId);
          if (existing) {
            return { cart: state.cart.map(i => i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i) };
          }
          return { cart: [...state.cart, { productId, quantity: 1 }] };
        });
      },

      setCartItem: (productId, quantity) => {
        set(state => {
          const existing = state.cart.find(i => i.productId === productId);
          if (existing) {
            return { cart: state.cart.map(i => i.productId === productId ? { ...i, quantity } : i) };
          }
          return { cart: [...state.cart, { productId, quantity }] };
        });
      },

      removeFromCart: (productId) => {
        set(state => ({ cart: state.cart.filter(i => i.productId !== productId) }));
      },

      updateCartQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId);
          return;
        }
        set(state => ({ cart: state.cart.map(i => i.productId === productId ? { ...i, quantity } : i) }));
      },

      clearCart: () => set({ cart: [] }),

      getCartCount: () => get().cart.reduce((sum, i) => sum + i.quantity, 0),

      getCartTotal: () => {
        const cart = get().cart;
        return cart.reduce((sum, item) => {
          const product = PRODUCTS.find(p => p.id === item.productId);
          return sum + (product ? product.price * item.quantity : 0);
        }, 0);
      },

      getCartItems: () => {
        return get().cart.map(item => {
          const product = PRODUCTS.find(p => p.id === item.productId)!;
          return { product, quantity: item.quantity };
        }).filter(i => i.product);
      },

      createOrder: (addressId, remark, coupon) => {
        const address = get().addresses.find(a => a.id === addressId) || get().addresses[0];
        const cartItems = get().getCartItems();
        const total = get().getCartTotal() - coupon;
        const now = new Date();
        const orderNo = `XXS${now.getFullYear()}${String(now.getMonth()+1).padStart(2,'0')}${String(now.getDate()).padStart(2,'0')}${String(now.getHours()).padStart(2,'0')}${String(now.getMinutes()).padStart(2,'0')}${String(Math.floor(Math.random()*9999)).padStart(4,'0')}`;
        
        const order: Order = {
          id: orderNo,
          orderNo,
          status: 'pending_ship',
          statusText: '待发货',
          items: cartItems,
          totalAmount: Math.max(total, 0),
          address,
          createTime: now.toLocaleString('zh-CN'),
          remark,
          expressNo: undefined,
          expressCompany: undefined,
        };
        
        // 埋点：提交订单
        analytics.purchase(
          orderNo,
          Math.max(total, 0),
          cartItems.map(i => ({ id: i.product.id, name: i.product.name, qty: i.quantity }))
        );

        // 写入 Supabase（异步，不阻塞用户体验）
        createSupabaseOrder({
          orderNo,
          totalAmount: Math.max(total, 0),
          remark: remark || '',
          address: {
            name: address.name,
            phone: address.phone,
            detail: `${address.region} ${address.detail}`,
          },
          items: cartItems.map(i => ({
            productId: i.product.id,
            productName: i.product.name,
            productImage: i.product.image,
            price: i.product.price,
            quantity: i.quantity,
          })),
        }).then(() => {
          // 写入成功后，立即更新本地销量缓存
          set(state => {
            const newMap = { ...state.salesMap };
            for (const item of cartItems) {
              newMap[item.product.id] = (newMap[item.product.id] ?? 0) + item.quantity;
            }
            return { salesMap: newMap };
          });
        });

        set(state => ({ orders: [order, ...state.orders] }));
        get().clearCart();
        return order;
      },

      // 用户删除订单只删本地，不删 Supabase 数据库
      deleteOrder: (orderId) => {
        set(state => ({ orders: state.orders.filter(o => o.id !== orderId) }));
      },

      setLastPaidOrder: (order) => set({ lastPaidOrder: order }),
    }),
    {
      name: 'xixiaoshu-store',
      version: 2,
      partialize: (state) => ({ cart: state.cart, orders: state.orders, addresses: state.addresses }),
      migrate: (persisted, version) => {
        if (version < 1) {
          const old = persisted as { cart?: CartItem[]; orders?: Order[]; addresses?: Address[] };
          return {
            cart: old.cart ?? [],
            orders: old.orders ?? [],
            addresses: DEFAULT_ADDRESSES,
          };
        }
        if (version < 2) {
          // v1→v2: 保留现有数据，新增 salesMap 字段由 loadSales 初始化
          return persisted;
        }
        return persisted;
      },
    }
  )
);
