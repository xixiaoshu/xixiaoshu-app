import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { PRODUCTS, SERIES, DEFAULT_ADDRESSES } from './data';
import type { Product, Address, Order } from './data';
import { analytics } from './lib/supabase';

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
  
  addToCart: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartCount: () => number;
  getCartTotal: () => number;
  getCartItems: () => { product: Product; quantity: number }[];
  
  createOrder: (addressId: string, remark: string, coupon: number) => Order;
  setLastPaidOrder: (order: Order) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      currentPage: 'splash',
      pageHistory: [],
      selectedProductId: null,
      selectedOrderId: null,
      activeTab: 'home',
      activeCategoryId: 'original',
      cart: [],
      addresses: DEFAULT_ADDRESSES,
      orders: [],
      lastPaidOrder: null,

      navigate: (page, params) => {
        // 埋点：页面访问
        analytics.pageView(page);
        // 埋点：查看商品详情
        if (page === 'product_detail' && params?.productId) {
          const product = PRODUCTS.find(p => p.id === params.productId);
          if (product) analytics.viewProduct(product.id, product.name, product.price);
        }
        // 埋点：进入结算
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
        const series = SERIES.find(s => s.id === id);
        if (series) analytics.selectCategory(id, series.name);
        set({ activeCategoryId: id });
      },

      addToCart: (productId) => {
        // 埋点：加入购物车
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
        
        set(state => ({ orders: [order, ...state.orders] }));
        get().clearCart();
        return order;
      },

      setLastPaidOrder: (order) => set({ lastPaidOrder: order }),
    }),
    {
      name: 'xixiaoshu-store',
      partialize: (state) => ({ cart: state.cart, orders: state.orders, addresses: state.addresses }),
    }
  )
);
