import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { useAppStore } from '../store';
import { PRODUCTS, SERIES } from '../data';

export default function CategoryPage() {
  const { navigate, addToCart, activeCategoryId, setActiveCategoryId } = useAppStore();
  const [addedId, setAddedId] = useState<string | null>(null);

  const currentSeries = SERIES.find(s => s.id === activeCategoryId) || SERIES[0];
  const filteredProducts = PRODUCTS.filter(p => p.series === activeCategoryId);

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
        <div className="text-gray-400 text-xs mt-0.5">4款主系列 · 富硒零食精选</div>
      </div>

      {/* 主体：左侧分类 + 右侧商品 */}
      <div className="flex flex-1 overflow-hidden">
        {/* 左侧分类列表 */}
        <div className="w-22 bg-white flex flex-col overflow-y-auto py-1" style={{ width: '88px', scrollbarWidth: 'none' }}>
          {SERIES.map(s => (
            <button
              key={s.id}
              onClick={() => setActiveCategoryId(s.id)}
              className={`flex flex-col items-center py-3 px-1 gap-1 relative transition-all btn-press ${activeCategoryId === s.id ? 'bg-orange-50' : ''}`}
            >
              {activeCategoryId === s.id && (
                <div className="absolute left-0 top-2 bottom-2 w-0.5 rounded-r bg-orange-500" />
              )}
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-xl transition-transform ${activeCategoryId === s.id ? 'scale-110' : ''}`}
                style={{ background: s.bgColor }}
              >
                {s.icon}
              </div>
              <span className={`text-xs text-center leading-tight ${activeCategoryId === s.id ? 'text-orange-500 font-bold' : 'text-gray-500'}`}>
                {s.name}
              </span>
            </button>
          ))}
        </div>

        {/* 右侧商品列表 */}
        <div className="flex-1 overflow-y-auto pb-nav" style={{ scrollbarWidth: 'none' }}>
          {/* 系列头部Banner */}
          <div
            className="m-2.5 rounded-2xl overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${currentSeries.color}20, ${currentSeries.color}08)`,
              border: `1px solid ${currentSeries.color}30`
            }}
          >
            <div className="flex items-center gap-2.5 p-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: currentSeries.bgColor }}>
                {currentSeries.icon}
              </div>
              <div>
                <div className="font-bold text-gray-800 text-sm">{currentSeries.name}</div>
                <div className="text-gray-500 text-xs">{currentSeries.tagline}</div>
                <div className="text-xs mt-0.5 font-medium" style={{ color: currentSeries.color }}>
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
                className="bg-white rounded-2xl overflow-hidden card-shadow btn-press flex"
                onClick={() => navigate('product_detail', { productId: p.id })}
              >
                <div className="w-24 h-24 flex items-center justify-center text-4xl flex-shrink-0" style={{ background: p.bgColor }}>
                  {p.image}
                </div>
                <div className="flex-1 p-2.5 flex flex-col justify-between">
                  <div>
                    <div className="font-medium text-gray-800 text-xs leading-tight mb-1">{p.name}</div>
                    <div className="text-gray-400 text-xs mb-1">{p.spec}</div>
                    <div className="flex flex-wrap gap-1">
                      {p.tags.slice(0, 2).map(t => (
                        <span key={t} className="text-xs px-1.5 py-0.5 rounded-full" style={{ background: '#FFF3E0', color: '#FF8C00' }}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-orange-500 font-bold text-sm">¥{p.price}</span>
                      <span className="text-gray-300 text-xs line-through ml-1">¥{p.originalPrice}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <ChevronRight size={12} className="text-gray-300" />
                      <button
                        className="w-7 h-7 rounded-full flex items-center justify-center text-white btn-press shadow text-sm font-bold"
                        style={{ background: addedId === p.id ? '#52c41a' : '#FF8C00' }}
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
