@echo off
chcp 65001 >nul
title 硒小薯电商小程序 - 启动中...
echo.
echo  ==========================================
echo   🥔  硒小薯电商小程序 正在启动...
echo  ==========================================
echo.

SET NODE="C:\Users\长文\.workbuddy\binaries\node\versions\22.12.0.installing.33928.__extract_temp__\node-v22.12.0-win-x64\node.exe"
SET APP_DIR="C:\Users\长文\Desktop\xixiaoshu-app"

:: 检查端口3000是否被占用
netstat -ano | findstr ":3000 " >nul 2>&1
if %errorlevel% == 0 (
    echo  端口3000已被占用，尝试3001...
    set PORT=3001
) else (
    set PORT=3000
)

echo  正在启动开发服务器，端口: %PORT%
echo.

cd /d %APP_DIR%

:: 后台启动 vite 开发服务器
start "" /B %NODE% node_modules\vite\bin\vite.js --host 0.0.0.0 --port %PORT%

:: 等待服务器启动
echo  等待服务器就绪...
timeout /t 3 /nobreak >nul

:: 打开浏览器
echo  正在打开浏览器...
start "" "http://localhost:%PORT%"

echo.
echo  ✅ 硒小薯小程序已启动！
echo     本地访问: http://localhost:%PORT%
echo     手机访问: http://[本机IP]:%PORT%
echo.
echo  按任意键关闭此窗口（服务器将继续在后台运行）
echo  如需停止服务器，请关闭后台 node 进程
echo.
pause >nul
