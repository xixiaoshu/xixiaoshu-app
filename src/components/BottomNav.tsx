import { Home, Grid, ShoppingCart, User } from 'lucide-react';
import { useAppStore } from '../store';

export default function BottomNav() {
  const { activeTab, setActiveTab } = useAppStore();

  const tabs = [
    { id: 'home' as const, icon: Home, label: '首页' },
    { id: 'category' as const, icon: Grid, label: '分类' },
    { id: 'cart' as const, icon: ShoppingCart, label: '购物车' },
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
                  className={`transition-colors ${active ? 'text-[#FFA54F]' : 'text-gray-400'}`}
                  strokeWidth={active ? 2.5 : 1.8}
                />
              </div>
              <span className={`text-xs transition-colors leading-none ${active ? 'text-[#FFA54F] font-medium' : 'text-gray-400'}`}>
                {tab.label}
              </span>
              {active && (
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-[#FFA54F]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
