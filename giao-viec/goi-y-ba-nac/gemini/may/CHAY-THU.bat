@echo off
chcp 65001 >nul
cd /d "%~dp0"
set "PY="
where py >nul 2>nul && set "PY=py -3"
if not defined PY ( where python >nul 2>nul && set "PY=python" )
if not defined PY (
  echo Chua tim thay Python. Cai o https://www.python.org/downloads/ ^(tich "Add python.exe to PATH"^) roi chay lai.
  pause
  exit /b 1
)
%PY% chay_goi_y.py --thu
pause
