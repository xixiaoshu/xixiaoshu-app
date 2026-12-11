# 硒小薯 · 富硒零食电商小程序

源自湖北恩施「世界硒都」的富硒零食电商应用。融合土家族西兰卡普非遗文化，以富硒小土豆为载体，集商品浏览、规格选择、购物车、下单、订单管理于一体。

- **线上域名**：https://deeplove.icu
- **部署平台**：EdgeOne Pages
- **后端 / 数据库**：Supabase（用户行为埋点、订单存储、动态销量）
- **项目起源**：湖北恩施学院硒豆团队项目

## 功能特性

- 四大商品分类：经典款、四季限定款、情怀礼盒款、IP 周边
- 完整购物链路：首页 → 分类 → 商品详情（规格选择）→ 购物车 → 确认订单 → 支付成功 → 订单列表
- 用户行为埋点：`page_view` / `view_product` / `add_to_cart` / `begin_checkout` / `purchase` / `select_category`
- 订单与销量实时写入 Supabase，本地缓存动态销量
- 移动端优先的 UI，品牌主色 `#FF8C00`

## 技术栈

| 层面 | 技术 |
|------|------|
| 框架 | React 19 + TypeScript |
| 构建 | Vite 8 |
| 样式 | Tailwind CSS 4 |
| 状态管理 | Zustand（含 persist 本地持久化） |
| 图标 | lucide-react |
| 后端 | Supabase（PostgreSQL + REST） |
| 部署 | EdgeOne Pages（自定义域名 deeplove.icu） |

## 目录结构

```
src/
├── main.tsx / App.tsx     应用入口与路由
├── store.ts               Zustand 全局状态（购物车、订单、导航、销量）
├── data.ts                商品、分类、地址数据模型
├── lib/supabase.ts        Supabase 客户端与埋点/订单接口
├── pages/                 各功能页面
└── components/            通用组件（底部导航等）
public/                    图片、图标、SPA 404 兜底
supabase-setup.sql         数据库建表与策略初始化脚本
```

## 本地开发

```bash
npm install
cp .env.example .env      # 填入 Supabase URL 与 anon key
npm run dev               # 默认 http://localhost:3000
```

生产构建：

```bash
npm run build             # 产物输出到 dist/
npm run preview
```

## 后端初始化

在 Supabase 控制台的 SQL Editor 中执行 `supabase-setup.sql`，创建 `events`（埋点）、`orders`（订单）等数据表与行级安全策略。所需的 `VITE_SUPABASE_URL` 与 `VITE_SUPABASE_ANON_KEY` 通过环境变量注入（本地放 `.env`，线上在部署平台配置）。

> `.env` 已在 `.gitignore` 中忽略，密钥不会进入仓库。

## 部署

主站部署在 EdgeOne Pages 并绑定自定义域名 `deeplove.icu`，构建产物为 `dist/`。仓库内另保留 GitHub Pages 工作流（`.github/workflows/deploy.yml`）作为备份部署方案，推送到 `main` 分支时自动构建发布。

更多部署细节见 `部署教程.md`。
