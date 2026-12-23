@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Lemonmath - Gemini viet goi y
if not exist chay_goi_y.py if exist goi-viec.zip tar -xf goi-viec.zip
if not exist chay_goi_y.py (
  echo Thieu tep cua chuong trinh. Hay giai nen CA thu muc roi bam lai.
  pause
  exit /b 1
)
set "PY="
set "PYW="
where py >nul 2>nul && set "PY=py -3" && set "PYW=pyw -3"
if not defined PY (
  python -c "import sys" >nul 2>nul && set "PY=python" && set "PYW=pythonw"
)
if not defined PY (
  echo May chua co Python. Trang tai Python se mo ra.
  echo Khi cai, nho tich o "Add python.exe to PATH". Cai xong bam lai tep nay.
  start "" https://www.python.org/downloads/
  pause
  exit /b 1
)
echo [1/3] Chuan bi thu vien...
%PY% -c "import google.genai" >nul 2>nul || %PY% -m pip install --user --quiet google-genai
%PY% -c "import google.genai" >nul 2>nul
if errorlevel 1 (
  echo Khong cai duoc thu vien google-genai. Chup man hinh nay gui Claude.
  pause
  exit /b 1
)
echo [2/3] Kiem tra khoa API Gemini...
if not defined GEMINI_API_KEY if not defined GOOGLE_API_KEY if not exist khoa-api.txt goto hoikhoa
goto thukhoa
:hoikhoa
echo Trang lay khoa se mo ra: bam "Create API key", chep khoa, dan vao day.
start "" https://aistudio.google.com/apikey
set "KEY="
set /p "KEY=Dan khoa API roi bam Enter: "
if not defined KEY goto hoikhoa
setx GEMINI_API_KEY "%KEY%" >nul
set "GEMINI_API_KEY=%KEY%"
:thukhoa
%PY% chay_goi_y.py --kiem-tra
if errorlevel 1 (
  echo.
  echo Khoa API chua dung duoc.
  goto hoikhoa
)
schtasks /create /tn "Lemonmath goi y ba nac" /tr "%PYW% \"%~dp0chay_goi_y.py\" --lich" /sc hourly /mo 1 /f >nul 2>nul
if errorlevel 1 (
  echo Khong dat duoc lich tu dong. Khi het han muc trong ngay, hom sau ban bam lai tep nay.
) else (
  echo Da dat lich: moi gio may tu lam tiep, xong het thi tu go lich.
)
echo [3/3] Bat dau lam. Co the thu nho cua so nay.
echo.
%PY% chay_goi_y.py
echo.
pause
