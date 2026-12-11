import { useState } from 'react';
import { ChevronLeft, Trash2 } from 'lucide-react';
import { useAppStore } from '../store';

export default function CartPage() {
  const { goBack, navigate, setActiveTab, getCartItems, getCartCount, updateCartQuantity, removeFromCart } = useAppStore();
  const cartItems = getCartItems();
  const [selected, setSelected] = useState<Set<string>>(new Set(cartItems.map(i => i.product.id)));

  const toggleSelect = (id: string) => {
    const s = new Set(selected);
    s.has(id) ? s.delete(id) : s.add(id);
    setSelected(s);
  };
  const allSelected = cartItems.length > 0 && cartItems.every(i => selected.has(i.product.id));
  const toggleAll = () => allSelected ? setSelected(new Set()) : setSelected(new Set(cartItems.map(i => i.product.id)));
  const selectedTotal = cartItems.filter(i => selected.has(i.product.id)).reduce((s, i) => s + i.product.price * i.quantity, 0);
  const selectedCount = cartItems.filter(i => selected.has(i.product.id)).reduce((s, i) => s + i.quantity, 0);

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* 顶部 */}
      <div className="flex-shrink-0 bg-white px-4 flex items-center justify-between shadow-sm safe-top" style={{ paddingBottom: '12px' }}>
        <button onClick={goBack} className="btn-press w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
          <ChevronLeft size={20} className="text-gray-600" />
        </button>
        <span className="font-bold text-gray-800 text-lg">购物车</span>
        <span className="text-sm text-gray-400">{getCartCount()}件</span>
      </div>

      {cartItems.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="text-7xl mb-4 opacity-30">🛒</div>
          <div className="text-gray-400 text-base mb-1.5">购物车空空如也</div>
          <div className="text-gray-300 text-sm mb-6">去挑选好吃的硒小薯吧！</div>
          <button onClick={() => setActiveTab('home')}
            className="btn-press px-8 py-3 rounded-2xl text-white font-medium shadow-lg"
            style={{ background: 'linear-gradient(135deg, #FFA54F, #FF8C00)' }}>
            去逛逛
          </button>
        </div>
      ) : (
        <>
          {/* 商品列表（可滚动） */}
          <div className="scroll-view flex-1">
            <div className="mx-3 mt-3 bg-[#FFF5EB] rounded-xl px-3 py-2 flex items-center gap-2">
              <span>💝</span>
              <span className="text-[#FF8C00] text-xs">本次购买将捐赠 <strong>¥{cartItems.reduce((s,i) => s+i.quantity, 0)}.00</strong> 助力山区教育</span>
            </div>

            <div className="mx-3 mt-3 bg-white rounded-2xl overflow-hidden card-shadow">
              {cartItems.map((item, idx) => (
                <div key={item.product.id}>
                  {idx > 0 && <div className="mx-4 h-px bg-gray-50" />}
                  <div className="flex items-center gap-3 p-3">
                    <button onClick={() => toggleSelect(item.product.id)}
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${selected.has(item.product.id) ? 'border-[#FFB870] bg-[#FFB870]' : 'border-gray-300'}`}>
                      {selected.has(item.product.id) && <span className="text-white text-xs">✓</span>}
                    </button>
                    <div className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl flex-shrink-0 overflow-hidden" style={{ background: item.product.bgColor }}>
                      {item.product.image.startsWith('/') ? (
                        <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                      ) : (
                        item.product.image
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-800 leading-tight truncate">{item.product.name}</div>
                      <div className="text-gray-400 text-xs mt-0.5">{item.product.spec}</div>
                      <div className="flex items-center justify-between mt-1.5">
                        <span className="text-[#FFA54F] font-bold text-sm">¥{item.product.price}</span>
                        <div className="flex items-center gap-2">
                          <button onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                            className="w-6 h-6 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 btn-press font-bold">−</button>
                          <span className="text-gray-800 font-medium text-sm w-4 text-center">{item.quantity}</span>
                          <button onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                            className="w-6 h-6 rounded-full flex items-center justify-center text-white btn-press font-bold"
                            style={{ background: '#FFA54F' }}>+</button>
                        </div>
                      </div>
                    </div>
                    <button onClick={() => removeFromCart(item.product.id)} className="btn-press p-1.5 rounded-full">
                      <Trash2 size={15} className="text-gray-300" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="h-4" />
          </div>

          {/* 底部结算栏（流式，不fixed） */}
          <div className="flex-shrink-0 bg-white border-t border-gray-100 px-4 py-3 flex items-center gap-3">
            <button onClick={toggleAll} className="flex items-center gap-1.5">
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${allSelected ? 'border-[#FFB870] bg-[#FFB870]' : 'border-gray-300'}`}>
                {allSelected && <span className="text-white text-xs">✓</span>}
              </div>
              <span className="text-gray-500 text-sm">全选</span>
            </button>
            <div className="flex-1">
              <div>
                <span className="text-sm text-gray-600">合计：</span>
                <span className="text-[#FFA54F] font-bold text-lg">¥{selectedTotal.toFixed(2)}</span>
              </div>
              <div className="text-gray-400 text-xs">已选{selectedCount}件</div>
            </div>
            <button
              onClick={() => selectedCount > 0 && navigate('order_confirm')}
              disabled={selectedCount === 0}
              className="btn-press px-5 py-3 rounded-2xl text-white font-bold text-sm shadow-lg"
              style={{ background: selectedCount > 0 ? 'linear-gradient(135deg, #FFA54F, #FF8C00)' : '#ccc' }}
            >
              去结算({selectedCount})
            </button>
          </div>
        </>
      )}
    </div>
  );
}
