import { Home, Grid, ShoppingCart, User } from 'lucide-react';
import { useAppStore } from '../store';

export default function BottomNav() {
  const { activeTab, setActiveTab, getCartCount } = useAppStore();
  const cartCount = getCartCount();

  const tabs = [
    { id: 'home' as const, icon: Home, label: '首页' },
    { id: 'category' as const, icon: Grid, label: '分类' },
    { id: 'cart' as const, icon: ShoppingCart, label: '购物车', badge: cartCount },
    { id: 'mine' as const, icon: User, label: '我的' },
  ];

  return (
    <div
      className="flex-shrink-0 bg-white border-t border-gray-100 z-20"
      style={{ boxShadow: '0 -2px 10px rgba(0,0,0,0.06)', height: '60px' }}
    >
      <div className="flex h-full">
        {tabs.map(tab => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex-1 flex flex-col items-center justify-center gap-0.5 relative btn-press"
            >
              <div className="relative">
                <tab.icon
                  size={22}
                  className={`transition-colors ${active ? 'text-orange-500' : 'text-gray-400'}`}
                  strokeWidth={active ? 2.5 : 1.8}
                />
                {tab.badge && tab.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center px-0.5 font-bold leading-none">
                    {tab.badge > 99 ? '99+' : tab.badge}
                  </span>
                )}
              </div>
              <span className={`text-xs transition-colors leading-none ${active ? 'text-orange-500 font-medium' : 'text-gray-400'}`}>
                {tab.label}
              </span>
              {active && (
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-orange-500" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
