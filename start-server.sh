#!/bin/bash

# 登革熱防範資訊網 - 本地測試伺服器啟動腳本

echo "🦟 登革熱防範資訊網 - 本地伺服器"
echo "=================================="
echo ""

# 檢查是否有 Python
if command -v python3 &> /dev/null; then
    echo "✅ 使用 Python 3 啟動伺服器..."
    echo "🌐 伺服器位址: http://localhost:8000"
    echo "📝 按 Ctrl+C 停止伺服器"
    echo ""
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "✅ 使用 Python 啟動伺服器..."
    echo "🌐 伺服器位址: http://localhost:8000"
    echo "📝 按 Ctrl+C 停止伺服器"
    echo ""
    python -m http.server 8000
else
    echo "❌ 找不到 Python"
    echo "請安裝 Python 或直接用瀏覽器打開 index.html"
    echo ""
    echo "或使用以下方式："
    echo "  - Node.js: npx http-server"
    echo "  - PHP: php -S localhost:8000"
    exit 1
fi
