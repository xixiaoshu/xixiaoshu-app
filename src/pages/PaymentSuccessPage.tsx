import { useAppStore } from '../store';

export default function PaymentSuccessPage() {
  const { navigate, setActiveTab, lastPaidOrder } = useAppStore();

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="scroll-view flex-1 flex flex-col items-center justify-center px-6 py-8">
        {/* 成功图标 */}
        <div className="anim-bounce-in">
          <div className="w-28 h-28 rounded-full flex items-center justify-center mb-4 shadow-lg"
            style={{ background: 'linear-gradient(135deg, #52c41a 0%, #389e0d 100%)' }}>
            <span className="text-white text-5xl">✓</span>
          </div>
        </div>

        <div className="text-2xl font-bold text-gray-800 mb-2 anim-slide-up">支付成功！</div>
        <div className="text-gray-400 text-sm text-center anim-slide-up">
          感谢您购买"硒小薯"，您的爱心已<span className="text-orange-500">捐赠1元</span>助力山区教育 💝
        </div>

        {/* 订单信息 */}
        {lastPaidOrder && (
          <div className="mt-6 w-full bg-white rounded-2xl p-4 card-shadow anim-slide-up">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-500">订单编号</span>
              <span className="text-gray-700 font-medium">{lastPaidOrder.orderNo}</span>
            </div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-500">支付金额</span>
              <span className="text-orange-500 font-bold">¥{lastPaidOrder.totalAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-500">收货人</span>
              <span className="text-gray-700">{lastPaidOrder.address?.name} {lastPaidOrder.address?.phone}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">下单时间</span>
              <span className="text-gray-700">{lastPaidOrder.createTime}</span>
            </div>
          </div>
        )}

        {/* 配送预计 */}
        <div className="mt-4 w-full bg-orange-50 rounded-2xl p-4 flex items-start gap-3">
          <span className="text-2xl">🚚</span>
          <div>
            <div className="font-medium text-gray-800 text-sm">预计2-3天发货</div>
            <div className="text-gray-500 text-xs mt-0.5">顺丰速运 · 全程溯源 · 品质保障</div>
          </div>
        </div>

        {/* 公益证明 */}
        <div className="mt-3 w-full bg-green-50 rounded-2xl p-4 flex items-start gap-3">
          <span className="text-2xl">💝</span>
          <div>
            <div className="font-medium text-green-700 text-sm">公益捐赠已成功</div>
            <div className="text-green-600/70 text-xs mt-0.5">本次购买已为山区教育捐赠，感谢您的爱心！</div>
          </div>
        </div>

        {/* 操作按钮 */}
        <div className="mt-6 w-full space-y-3">
          <button onClick={() => navigate('order_list')}
            className="btn-press w-full py-3.5 rounded-2xl text-white font-bold shadow-lg"
            style={{ background: 'linear-gradient(135deg, #FF8C00, #FF6B00)' }}>
            查看订单
          </button>
          <button onClick={() => setActiveTab('home')}
            className="btn-press w-full py-3.5 rounded-2xl text-orange-500 font-bold border-2 border-orange-400 bg-orange-50">
            返回首页
          </button>
        </div>

        {/* 分享 */}
        <div className="mt-4 flex items-center gap-2 text-gray-400 text-sm">
          <span>🌟</span>
          <span>分享给朋友，让更多人尝到富硒好味道</span>
        </div>
      </div>
    </div>
  );
}
