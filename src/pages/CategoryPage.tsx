import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { useAppStore } from '../store';
import { PRODUCTS, CATEGORIES } from '../data';

export default function CategoryPage() {
  const { navigate, addToCart, activeCategoryId, setActiveCategoryId, getProductSales } = useAppStore();
  const [addedId, setAddedId] = useState<string | null>(null);

  // 当前选中的分类
  const currentCategory = CATEGORIES.find(c => c.id === activeCategoryId) || CATEGORIES[0];
  const filteredProducts = PRODUCTS.filter(p => p.category === activeCategoryId);

  const handleAdd = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    addToCart(id);
    setAddedId(id);
    setTimeout(() => setAddedId(null), 800);
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* 顶部标题 */}
      <div className="flex-shrink-0 bg-white px-4 safe-top pb-3 shadow-sm">
        <div className="text-lg font-bold text-gray-800">全部分类</div>
        <div className="text-gray-400 text-xs mt-0.5">经典款 · 四季限定 · 非遗特色 · IP周边</div>
      </div>

      {/* 主体：左侧分类 + 右侧商品 */}
      <div className="flex flex-1 overflow-hidden">
        {/* 左侧分类列表 */}
        <div className="w-22 bg-white flex flex-col overflow-y-auto py-1" style={{ width: '88px', scrollbarWidth: 'none' }}>
          {CATEGORIES.map(c => (
            <button
              key={c.id}
              onClick={() => setActiveCategoryId(c.id)}
              className={`flex flex-col items-center py-3 px-1 gap-1 relative transition-all btn-press ${activeCategoryId === c.id ? 'bg-[#FFF5EB]' : ''}`}
            >
              {activeCategoryId === c.id && (
                <div className="absolute left-0 top-2 bottom-2 w-0.5 rounded-r bg-[#FFA54F]" />
              )}
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform overflow-hidden ${activeCategoryId === c.id ? 'scale-110' : ''}`}
                style={{ background: c.bgColor }}
              >
                {c.icon.startsWith('/') ? (
                  <img src={c.icon} alt={c.name} className="w-8 h-8 object-contain" />
                ) : (
                  <span className="text-xl">{c.icon}</span>
                )}
              </div>
              <span className={`text-xs text-center leading-tight ${activeCategoryId === c.id ? 'text-[#FFA54F] font-bold' : 'text-gray-500'}`}>
                {c.name}
              </span>
            </button>
          ))}
        </div>

        {/* 右侧商品列表 */}
        <div className="flex-1 overflow-y-auto pb-nav" style={{ scrollbarWidth: 'none' }}>
          {/* 分类头部Banner */}
          <div className="m-2.5 rounded-2xl overflow-hidden bg-white card-shadow">
            <div className="flex items-center gap-2.5 p-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 overflow-hidden" style={{ background: currentCategory.bgColor }}>
                {currentCategory.icon.startsWith('/') ? (
                  <img src={currentCategory.icon} alt={currentCategory.name} className="w-9 h-9 object-contain" />
                ) : (
                  <span className="text-2xl">{currentCategory.icon}</span>
                )}
              </div>
              <div>
                <div className="font-bold text-gray-800 text-sm">{currentCategory.name}</div>
                <div className="text-gray-500 text-xs">{currentCategory.tagline}</div>
                <div className="text-xs mt-0.5 font-medium text-[#FFA54F]">
                  共{filteredProducts.length}款商品
                </div>
              </div>
            </div>
          </div>



          {/* 商品卡片列表 */}
          <div className="px-2.5 flex flex-col gap-2.5">
            {filteredProducts.map(p => (
              <div
                key={p.id}
                className="bg-white rounded-2xl overflow-hidden card-shadow btn-press grid grid-cols-[96px_1fr]"
                onClick={() => navigate('product_detail', { productId: p.id })}
              >
                <div className="flex items-center justify-center text-4xl" style={{ background: p.bgColor }}>
                  {p.image.startsWith('/') ? (
                    <img src={p.image} alt={p.name} className="w-20 h-20 object-contain" />
                  ) : (
                    p.image
                  )}
                </div>
                <div className="p-2.5 flex flex-col justify-between">
                  <div>
                    <div className="font-medium text-gray-800 text-xs leading-tight mb-1">{p.name}</div>
                    <div className="text-gray-400 text-xs mb-1">{p.spec}</div>
                    <div className="flex flex-wrap gap-1">
                      {p.tags.slice(0, 2).map(t => (
                        <span key={t} className="text-xs px-1.5 py-0.5 rounded-full" style={{ background: '#FFF5EB', color: '#FFA54F' }}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[#FFA54F] font-bold text-sm">¥{p.price}</span>
                      <span className="text-gray-300 text-xs ml-1">已售{getProductSales(p.id)}+</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <ChevronRight size={12} className="text-gray-300" />
                      <button
                        className="w-7 h-7 rounded-full flex items-center justify-center text-white btn-press shadow text-sm font-bold"
                        style={{ background: addedId === p.id ? '#FFB870' : '#FFA54F' }}
                        onClick={(e) => handleAdd(e, p.id)}
                      >
                        {addedId === p.id ? '✓' : '+'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
