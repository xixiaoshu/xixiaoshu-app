import { useEffect } from 'react';
import { useAppStore } from './store';
import SplashPage from './pages/SplashPage';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import OrderConfirmPage from './pages/OrderConfirmPage';
import PaymentSuccessPage from './pages/PaymentSuccessPage';
import MinePage from './pages/MinePage';
import OrderListPage from './pages/OrderListPage';
import BottomNav from './components/BottomNav';

const TAB_PAGES = ['home', 'category', 'cart', 'mine'];

export default function App() {
  const { currentPage } = useAppStore();
  const loadSales = useAppStore(s => s.loadSales);
  const showBottomNav = TAB_PAGES.includes(currentPage);

  // 应用启动时加载动态销量
  useEffect(() => {
    loadSales();
  }, [loadSales]);

  const renderPage = () => {
    switch (currentPage) {
      case 'splash':         return <SplashPage />;
      case 'home':           return <HomePage />;
      case 'category':       return <CategoryPage />;
      case 'product_detail': return <ProductDetailPage />;
      case 'cart':           return <CartPage />;
      case 'order_confirm':  return <OrderConfirmPage />;
      case 'payment_success':return <PaymentSuccessPage />;
      case 'mine':           return <MinePage />;
      case 'order_list':     return <OrderListPage />;
      default:               return <HomePage />;
    }
  };

  return (
    <div className="phone-frame">
      {/* 手机内容区（刘海下方） */}
      <div className="phone-content">
        {/* 页面主体 */}
        <div key={currentPage} className="page-container anim-slide-in">
          {renderPage()}
        </div>

        {/* 底部导航栏 */}
        {showBottomNav && <BottomNav />}
      </div>
    </div>
  );
}
