import { useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Tag, MessageSquare } from 'lucide-react';
import { useAppStore } from '../store';

export default function OrderConfirmPage() {
  const { goBack, navigate, getCartItems, getCartTotal, addresses, createOrder, setLastPaidOrder } = useAppStore();
  const cartItems = getCartItems();
  const subtotal = getCartTotal();
  const defaultAddr = addresses.find(a => a.isDefault) || addresses[0];
  const [selectedAddr] = useState(defaultAddr);
  const [remark, setRemark] = useState('');
  const [couponOpen, setCouponOpen] = useState(false);
  const coupons = [{ id: 1, name: '新人优惠券', discount: 2, min: 20 }, { id: 2, name: '满39减5', discount: 5, min: 39 }];
  const [selectedCoupon, setSelectedCoupon] = useState<null | typeof coupons[0]>(null);

  const shipping = subtotal > 0 ? (subtotal >= 59 ? 0 : 6) : 0;
  const total = Math.max(subtotal + shipping - (selectedCoupon?.discount || 0), 0);

  const handleSubmit = () => {
    const order = createOrder(selectedAddr?.id || '', remark, selectedCoupon?.discount || 0);
    setLastPaidOrder(order);
    navigate('payment_success');
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* 顶部 */}
      <div className="flex-shrink-0 bg-white px-4 flex items-center gap-3 shadow-sm safe-top" style={{ paddingBottom: '12px' }}>
        <button onClick={goBack} className="btn-press w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
          <ChevronLeft size={20} className="text-gray-600" />
        </button>
        <span className="font-bold text-gray-800 text-lg">确认订单</span>
      </div>

      {/* 可滚动内容 */}
      <div className="scroll-view flex-1">
        {/* 收货地址 */}
        <div className="bg-white mx-3 mt-3 rounded-2xl overflow-hidden card-shadow">
          <div className="px-4 py-3 flex items-start gap-3 relative">
            <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl bg-[#FFA54F]" />
            <MapPin size={18} className="text-[#FFA54F] mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              {selectedAddr ? (
                <>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-gray-800 text-sm">{selectedAddr.name}</span>
                    <span className="text-gray-500 text-sm">{selectedAddr.phone}</span>
                    {selectedAddr.isDefault && <span className="text-xs px-1.5 py-0.5 rounded text-[#FFA54F]" style={{ background: '#FFF3E0' }}>默认</span>}
                  </div>
                  <div className="text-gray-500 text-xs leading-relaxed">{selectedAddr.region} {selectedAddr.detail}</div>
                </>
              ) : (
                <div className="text-gray-400 text-sm">暂无收货地址，请添加</div>
              )}
            </div>
            <ChevronRight size={16} className="text-gray-300 flex-shrink-0" />
          </div>
        </div>

        {/* 商品清单 */}
        <div className="bg-white mx-3 mt-3 rounded-2xl overflow-hidden card-shadow">
          <div className="px-4 py-3 border-b border-gray-50">
            <span className="font-medium text-gray-800 text-sm">商品清单</span>
          </div>
          {cartItems.map(item => (
            <div key={item.product.id} className="flex items-center gap-3 px-4 py-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: item.product.bgColor }}>
                {item.product.image.startsWith('/') ? (
                  <img src={item.product.image} alt={item.product.name} className="w-9 h-9 object-contain" />
                ) : (
                  item.product.image
                )}
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-800 leading-tight">{item.product.name}</div>
                <div className="text-gray-400 text-xs mt-0.5">{item.product.spec} × {item.quantity}</div>
              </div>
              <div className="text-[#FFA54F] font-bold text-sm">¥{(item.product.price * item.quantity).toFixed(2)}</div>
            </div>
          ))}
          <div className="flex justify-between px-4 py-2.5 border-t border-gray-50">
            <span className="text-gray-500 text-sm">运费</span>
            <span className="text-sm">{shipping === 0 ? <span className="text-green-500 font-medium">免运费</span> : `¥${shipping}`}</span>
          </div>
          {subtotal > 0 && subtotal < 59 && (
            <div className="px-4 pb-3">
              <div className="bg-[#FFF5EB] rounded-xl px-3 py-2 text-[#FFA54F] text-xs text-center">
                再购 ¥{(59 - subtotal).toFixed(2)} 即可免运费！
              </div>
            </div>
          )}
        </div>

        {/* 优惠券 */}
        <div className="bg-white mx-3 mt-3 rounded-2xl overflow-hidden card-shadow">
          <button className="w-full flex items-center justify-between px-4 py-3 btn-press" onClick={() => setCouponOpen(!couponOpen)}>
            <div className="flex items-center gap-2">
              <Tag size={16} className="text-[#FFA54F]" />
              <span className="text-gray-700 text-sm font-medium">优惠券</span>
            </div>
            <div className="flex items-center gap-2">
              {selectedCoupon
                ? <span className="text-[#FFA54F] text-sm font-medium">-¥{selectedCoupon.discount}</span>
                : <span className="text-gray-400 text-xs">有{coupons.length}张可用</span>}
              <ChevronRight size={14} className={`text-gray-300 transition-transform ${couponOpen ? 'rotate-90' : ''}`} />
            </div>
          </button>
          {couponOpen && (
            <div className="px-4 pb-3 space-y-2 border-t border-gray-50">
              {coupons.map(c => (
                <button key={c.id}
                  onClick={() => { setSelectedCoupon(selectedCoupon?.id === c.id ? null : c); setCouponOpen(false); }}
                  className={`w-full flex items-center justify-between p-3 rounded-xl border-2 btn-press transition-all ${selectedCoupon?.id === c.id ? 'border-[#FFA54F] bg-[#FFF5EB]' : 'border-gray-100'}`}>
                  <div>
                    <div className="font-medium text-gray-800 text-sm">{c.name}</div>
                    <div className="text-gray-400 text-xs">满¥{c.min}可用</div>
                  </div>
                  <div className="text-[#FFA54F] font-bold">-¥{c.discount}</div>
                </button>
              ))}
              <button onClick={() => { setSelectedCoupon(null); setCouponOpen(false); }} className="w-full py-1.5 text-gray-400 text-sm btn-press">不使用优惠券</button>
            </div>
          )}
        </div>

        {/* 备注 */}
        <div className="bg-white mx-3 mt-3 rounded-2xl overflow-hidden card-shadow">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-50">
            <MessageSquare size={16} className="text-gray-400" />
            <span className="text-gray-700 text-sm font-medium">订单备注</span>
          </div>
          <div className="px-4 py-3">
            <input value={remark} onChange={e => setRemark(e.target.value)}
              placeholder="可填写口味偏好、包装要求等（选填）"
              className="w-full text-sm text-gray-600 outline-none placeholder-gray-300 bg-transparent" />
          </div>
        </div>

        {/* 费用明细 */}
        <div className="bg-white mx-3 mt-3 rounded-2xl p-4 card-shadow">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>商品合计</span><span>¥{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>运费</span><span>{shipping === 0 ? '¥0.00（免运费）' : `¥${shipping}.00`}</span>
            </div>
            {selectedCoupon && (
              <div className="flex justify-between text-green-500">
                <span>优惠券</span><span>-¥{selectedCoupon.discount}.00</span>
              </div>
            )}
            <div className="flex justify-between text-gray-400 text-xs">
              <span>公益捐赠</span>
              <span>¥{cartItems.reduce((s, i) => s + i.quantity, 0)}.00（已含）</span>
            </div>
            <div className="border-t border-gray-50 pt-2 flex justify-between font-bold">
              <span className="text-gray-800">实付金额</span>
              <span className="text-[#FFA54F] text-base">¥{total.toFixed(2)}</span>
            </div>
          </div>
        </div>
        <div className="h-4" />
      </div>

      {/* 底部提交栏（流式，不fixed） */}
      <div className="flex-shrink-0 bg-white border-t border-gray-100 px-4 py-3 flex items-center justify-between">
        <div>
          <span className="text-gray-500 text-xs">实付：</span>
          <span className="text-[#FFA54F] font-bold text-xl">¥{total.toFixed(2)}</span>
        </div>
        <button onClick={handleSubmit}
          className="btn-press px-7 py-3 rounded-2xl text-white font-bold shadow-lg"
          style={{ background: 'linear-gradient(135deg, #FFA54F, #FF8C00)' }}>
          提交订单
        </button>
      </div>
    </div>
  );
}
