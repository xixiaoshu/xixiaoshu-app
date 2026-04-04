@echo off
chcp 65001 >nul
title 硒小薯 - Gitee Pages 部署工具

echo.
echo  ╔══════════════════════════════════════╗
echo  ║   硒小薯电商小程序 - Gitee部署工具    ║
echo  ╚══════════════════════════════════════╝
echo.

:: ========== 请在这里填写你的Gitee用户名 ==========
set "GITEE_USERNAME=在这里填你的Gitee用户名"
:: ================================================

if "%GITEE_USERNAME%"=="在这里填你的Gitee用户名" (
    echo ⚠️  请先用记事本打开此文件，修改第11行的 GITEE_USERNAME
    echo    改为你的Gitee用户名（注册时填的），然后保存再运行
    echo.
    pause
    exit /b 1
)

:: 设置Node路径
set "NODE_DIR=C:\Users\长文\.workbuddy\binaries\node\versions\22.12.0.installing.33928.__extract_temp__\node-v22.12.0-win-x64"
set "PATH=%NODE_DIR%;%PATH%"
set "PROJECT_DIR=C:\Users\长文\Desktop\xixiaoshu-app"

cd /d "%PROJECT_DIR%"

echo [步骤 1/4] 构建项目...
echo.
set DEPLOY_PAGES=true
node node_modules\vite\bin\vite.js build
if errorlevel 1 (
    echo.
    echo ❌ 构建失败！请检查上面的错误信息
    pause
    exit /b 1
)
echo.
echo ✅ 构建成功！

echo.
echo [步骤 2/4] 提交源代码到 Gitee main 分支...
git add -A
git diff --staged --quiet
if not errorlevel 1 (
    echo    （代码无变化，跳过提交）
) else (
    git commit -m "更新 %date% %time:~0,5%"
    git push origin main
)

echo.
echo [步骤 3/4] 推送构建文件到 gh-pages 分支...
echo.

:: 进入dist目录，推送到gh-pages分支
cd /d "%PROJECT_DIR%\dist"

:: 初始化临时git仓库
git init -q
git checkout -b gh-pages 2>nul || git checkout gh-pages 2>nul
git add -A
git commit -m "build: %date% %time:~0,5%" -q

:: 强制推送到远程gh-pages分支
git push -f "https://gitee.com/%GITEE_USERNAME%/xixiaoshu-app.git" gh-pages
if errorlevel 1 (
    echo.
    echo ❌ 推送失败！可能原因：
    echo    1. 未设置Gitee仓库 - 请先按教程创建仓库
    echo    2. 网络问题 - 检查网络连接
    echo    3. 密码错误 - 重新输入Gitee账号密码
    echo.
    pause
    exit /b 1
)

cd /d "%PROJECT_DIR%"

echo.
echo ✅ 代码已推送到 Gitee！
echo.
echo ════════════════════════════════════════
echo  [步骤 4/4] 最后一步（需手动操作）：
echo ════════════════════════════════════════
echo.
echo  1. 打开浏览器，访问：
echo     https://gitee.com/%GITEE_USERNAME%/xixiaoshu-app
echo.
echo  2. 点击上方菜单 "服务" → "Gitee Pages"
echo.
echo  3. 确认分支是 "gh-pages"，点击 "更新"
echo.
echo  4. 等待约30秒后，你的小程序地址：
echo     https://%GITEE_USERNAME%.gitee.io/xixiaoshu-app/
echo.
echo ════════════════════════════════════════
echo.

:: 自动打开Gitee仓库页面
start "" "https://gitee.com/%GITEE_USERNAME%/xixiaoshu-app/pages"

pause
