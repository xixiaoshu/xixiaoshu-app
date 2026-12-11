# 硒小薯电商小程序 - natapp 公网映射指南

## 🚀 快速启动

1. **双击桌面** `硒小薯启动.bat` → 自动启动服务器并打开浏览器
2. 本地访问：`http://localhost:3000`

---

## 🌐 natapp 公网映射（让外部用户访问）

### 第一步：下载 natapp

访问官网：https://natapp.cn/

1. 注册账号并登录
2. 下载对应系统版本（Windows 64位）
3. 将 `natapp.exe` 放到桌面或任意目录

### 第二步：获取隧道 Token

1. 登录 natapp 官网
2. 点击"购买隧道" → 选择**免费隧道**
3. 隧道协议选 **HTTP**
4. 本地端口填 `3000`（或你实际运行的端口）
5. 获取 `authtoken`

### 第三步：启动映射

打开 CMD 或 PowerShell，运行：

```bash
natapp.exe -authtoken=你的authtoken
```

启动后会看到类似：
```
Tunnel Status    online
Version          2.3.9
Forwarding       http://abc123.natapp.cc -> 127.0.0.1:3000
```

**公网访问地址就是：`http://abc123.natapp.cc`**

### 第四步：手机访问体验

1. 手机和电脑连同一WiFi → 直接用局域网IP：`http://192.168.x.x:3000`
2. 使用 natapp 公网地址 → 任何地方均可访问

---

## 📱 最佳手机体验建议

- 用手机浏览器打开链接
- 点击"添加到主屏幕"，即可像APP一样使用
- 推荐使用微信内置浏览器打开，体验更接近小程序

---

## 🛠️ 修改项目内容

项目位置：`C:\Users\长文\Desktop\xixiaoshu-app\`

### 修改商品数据
编辑 `src/data.ts` → 修改商品价格、名称、描述等

### 修改页面UI
- 首页：`src/pages/HomePage.tsx`
- 分类页：`src/pages/CategoryPage.tsx`
- 商品详情：`src/pages/ProductDetailPage.tsx`
- 购物车：`src/pages/CartPage.tsx`
- 订单确认：`src/pages/OrderConfirmPage.tsx`
- 支付成功：`src/pages/PaymentSuccessPage.tsx`
- 我的：`src/pages/MinePage.tsx`

### 修改完成后重新构建

```bash
# 进入项目目录
cd C:\Users\长文\Desktop\xixiaoshu-app

# 构建生产版本
node node_modules\vite\bin\vite.js build

# 或继续用开发模式（实时更新）
node node_modules\vite\bin\vite.js --host 0.0.0.0 --port 3000
```

---

## 🎨 品牌色彩规范

| 用途 | 颜色 | 色值 |
|------|------|------|
| 主色（暖橙）| 🟠 | #FF8C00 |
| 深橙 | 🟤 | #FF6B00 |
| 米白背景 | ⬜ | #FFF8F0 |
| 深棕文字 | 🟫 | #5C3A1E |
| 藏青辅色 | 🔵 | #2E5B6E |

---

## 📞 技术支持

由 **硒豆团队** 开发维护  
湖北恩施学院 · 张馨月团队  
© 2026 版权所有
