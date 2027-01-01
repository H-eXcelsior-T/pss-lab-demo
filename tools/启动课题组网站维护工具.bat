@echo off
chcp 65001 >nul
cd /d "%~dp0.."
echo ============================================================
echo   北航 RODI 课题组官网 · 本地维护与自动同步工具
echo ============================================================
where python >nul 2>nul
if errorlevel 1 (
  echo [错误] 未检测到 Python 3，请先从 https://www.python.org/ 安装 Python 3 并勾选 Add to PATH。
  pause
  exit /b 1
)
python tools\update_site.py
pause
