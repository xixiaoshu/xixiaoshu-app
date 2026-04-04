# 硒小薯电商小程序 - 部署到 Gitee Pages 完整教程

> 使用 Gitee Pages，国内用户秒开，完全免费，不需要电脑开着

---

## 📌 为什么选 Gitee 而不是 GitHub？

| 对比 | GitHub Pages | Gitee Pages |
|-----|-------------|-------------|
| 国内访问速度 | ❌ 经常打不开 | ✅ 极快，国内CDN |
| 免费 | ✅ | ✅ |
| 注册 | 需要能访问GitHub | 手机号注册，秒开 |
| 部署方式 | 全自动 | 需点一下"更新"按钮 |

---

## 第一步：注册 Gitee 账号

1. 打开浏览器，访问：**https://gitee.com**
2. 点击右上角 **注册**
3. 用手机号注册（1分钟搞定）
4. 记住你的 **Gitee用户名**（之后小程序地址会用到）

---

## 第二步：在 Gitee 创建仓库

1. 登录 Gitee 后，点击右上角 **"+"** → **"新建仓库"**
2. 填写：
   - 仓库名称：`xixiaoshu-app`（**必须这个名字，跟配置一致**）
   - 开源/私有：选 **公开**（Pages功能要求公开）
   - 其他选项不用管
3. 点击 **"创建"**

---

## 第三步：在电脑上安装 Git（已安装可跳过）

1. 打开：**https://git-scm.com/download/win**
2. 下载安装（全部默认，一路Next）
3. 安装完成后打开 **PowerShell**，输入：
   ```
   git --version
   ```
   看到版本号即成功（如：`git version 2.47.1`）

---

## 第四步：配置 Git 身份（第一次用 Git 必须做）

打开 PowerShell，依次输入以下命令（替换成你的信息）：

```powershell
git config --global user.name "你的Gitee用户名"
git config --global user.email "你注册Gitee的邮箱"
```

---

## 第五步：把代码上传到 Gitee

打开 PowerShell，**逐条复制执行**：

```powershell
# 1. 进入项目文件夹
cd "C:\Users\长文\Desktop\xixiaoshu-app"

# 2. 初始化 Git 仓库
git init

# 3. 把所有文件加入
git add .

# 4. 第一次提交
git commit -m "硒小薯小程序首次部署"

# 5. 设置远程仓库（把下面的 [你的用户名] 替换成你的Gitee用户名）
git remote add origin https://gitee.com/[你的用户名]/xixiaoshu-app.git

# 6. 推送代码
git push -u origin main
```

> ⚠️ 第6步会弹出登录窗口，输入 Gitee 账号密码即可

---

## 第六步：构建项目（生成网页文件）

在 PowerShell 中继续执行：

```powershell
# 进入项目目录
cd "C:\Users\长文\Desktop\xixiaoshu-app"

# 设置Node路径
$env:PATH = "C:\Users\长文\.workbuddy\binaries\node\versions\22.12.0.installing.33928.__extract_temp__\node-v22.12.0-win-x64;" + $env:PATH

# 构建
$env:DEPLOY_PAGES = "true"
node node_modules\vite\bin\vite.js build
```

构建完成后会生成 `dist` 文件夹，里面是最终的网页文件。

---

## 第七步：把 dist 文件夹内容推送到 gh-pages 分支

Gitee Pages 需要一个专门的分支存放构建好的文件。

```powershell
# 在项目目录下执行

# 安装 gh-pages 工具（只需一次）
node node_modules\npm\bin\npm-cli.js install --save-dev gh-pages

# 推送 dist 到 gitee-pages 分支
node node_modules\.bin\gh-pages -d dist -b gh-pages
```

> 如果提示找不到 gh-pages，用下面的手动方法：

**手动方法（更可靠）**：
```powershell
# 进入 dist 文件夹
cd "C:\Users\长文\Desktop\xixiaoshu-app\dist"

# 初始化
git init
git add -A
git commit -m "build"

# 推送到 gh-pages 分支（替换[你的用户名]）
git push -f https://gitee.com/[你的用户名]/xixiaoshu-app.git main:gh-pages
```

---

## 第八步：开启 Gitee Pages

1. 打开 **https://gitee.com**，进入你的 `xixiaoshu-app` 仓库
2. 点击顶部菜单 **"服务"** → **"Gitee Pages"**
3. 配置：
   - 部署分支：选 **`gh-pages`**
   - 部署目录：**留空**（根目录）
   - 强制使用HTTPS：**勾选**
4. 点击 **"启动"**
5. 等待约30秒，看到 **"已开启Gitee Pages服务"** 就成功了！

---

## 🎉 访问你的小程序！

地址格式：
```
https://[你的Gitee用户名].gitee.io/xixiaoshu-app/
```

例如用户名是 `zhangsan`：
```
https://zhangsan.gitee.io/xixiaoshu-app/
```

**这个地址全国用户都能快速打开！** 发给朋友、老师都行。

---

## 第九步：以后更新代码怎么操作

每次修改了代码（比如改了商品价格），都要重新部署：

**方法一（简单）**：双击桌面项目文件夹里的 `部署到Gitee.bat` 脚本，然后去 Gitee 点一下"更新"按钮。

**方法二（手动）**：
```powershell
cd "C:\Users\长文\Desktop\xixiaoshu-app"

# 重新构建
$env:PATH = "C:\Users\长文\.workbuddy\binaries\node\versions\22.12.0.installing.33928.__extract_temp__\node-v22.12.0-win-x64;" + $env:PATH
$env:DEPLOY_PAGES = "true"
node node_modules\vite\bin\vite.js build

# 推送构建结果到gh-pages分支
cd dist
git init
git add -A
git commit -m "更新"
git push -f https://gitee.com/[你的用户名]/xixiaoshu-app.git main:gh-pages
cd ..
```

然后去 Gitee 仓库 → 服务 → Gitee Pages → 点 **"更新"**

---

## 第十步：配置 Supabase 数据库（可选，记录用户行为）

### 10.1 注册 Supabase
1. 打开：**https://supabase.com**（国内可访问）
2. 点击 **"Start your project"** → 用 GitHub 或邮箱注册
3. 创建新项目：
   - 名称：`xixiaoshu`
   - 数据库密码：设一个（记住）
   - 区域：选 **Northeast Asia (Tokyo)** 离国内最近

### 10.2 建立数据表

进入 Supabase 控制台 → **SQL Editor** → 粘贴以下 SQL 并执行：

```sql
-- 创建用户行为埋点表
CREATE TABLE IF NOT EXISTS analytics_events (
  id          BIGSERIAL PRIMARY KEY,
  session_id  TEXT NOT NULL,
  event_type  TEXT NOT NULL,
  page        TEXT,
  product_id  TEXT,
  product_name TEXT,
  amount      NUMERIC,
  metadata    JSONB,
  device      TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- 开启行级安全（只允许写入，不允许外部读取）
ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;

-- 允许匿名用户写入（前端需要）
CREATE POLICY "Allow anonymous insert" ON analytics_events
  FOR INSERT TO anon WITH CHECK (true);

-- 只有你自己（管理员）可以读取
CREATE POLICY "Allow owner select" ON analytics_events
  FOR SELECT USING (auth.role() = 'service_role');

-- 创建索引加速查询
CREATE INDEX idx_analytics_created_at ON analytics_events(created_at DESC);
CREATE INDEX idx_analytics_event_type ON analytics_events(event_type);
```

### 10.3 获取密钥

进入 Supabase 项目 → **Settings（齿轮图标）** → **API**

复制以下两个值：
- **Project URL**（格式：`https://xxxx.supabase.co`）
- **anon public key**（很长的字符串）

### 10.4 配置到项目

在项目文件夹新建文件 `.env.local`（用记事本新建，保存时选"所有文件"类型）：

```
VITE_SUPABASE_URL=https://你的项目ID.supabase.co
VITE_SUPABASE_ANON_KEY=你的anon_key
```

保存后重启小程序服务器即可。

### 10.5 查看数据

在 Supabase 控制台 → **Table Editor** → 选 `analytics_events`

就能看到每位访客的操作记录了！

---

## ❓ 常见问题

**Q：Gitee Pages 更新后还是旧版？**
A：在 Gitee 仓库页面点"服务"→"Gitee Pages"→"更新"，等30秒再刷新。

**Q：访问地址报404？**
A：确认部署的是 `gh-pages` 分支，且 `dist` 文件夹中有 `index.html`。

**Q：推送代码时需要密码？**
A：输入你的 Gitee 账号密码，或在 Gitee 设置里生成访问令牌(Token)替代密码。

**Q：能不能自定义域名（不用 gitee.io）？**
A：Gitee Pages Pro 版本支持自定义域名（付费），免费版只能用 gitee.io 地址。

---

*生成时间：2026-04-04 | 硒小薯项目*
