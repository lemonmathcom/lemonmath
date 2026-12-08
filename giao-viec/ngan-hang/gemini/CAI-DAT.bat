@echo off
chcp 65001 >nul
cd /d "%~dp0"
set "PY="
where py >nul 2>nul && set "PY=py -3"
if not defined PY ( where python >nul 2>nul && set "PY=python" )
if not defined PY (
  echo Chua tim thay Python tren may.
  echo Cai Python 3 tu https://www.python.org/downloads/ ^(tich o "Add python.exe to PATH"^), roi chay lai file nay.
  pause
  exit /b 1
)
echo [1/3] Cai thu vien google-genai, pypdf, tzdata ...
%PY% -m pip install --upgrade --quiet google-genai pypdf tzdata
if errorlevel 1 (
  echo Cai thu vien bi loi. Chup man hinh gui Claude.
  pause
  exit /b 1
)
echo.
echo [2/3] Khoa API Gemini: tao tai https://aistudio.google.com/apikey  (nut "Create API key")
set "KEY="
set /p "KEY=Dan khoa API vao day roi bam Enter (de trong neu da nhap truoc do): "
if defined KEY (
  setx GEMINI_API_KEY "%KEY%" >nul
  set "GEMINI_API_KEY=%KEY%"
  echo Da luu khoa API cho tai khoan Windows nay.
)
echo.
echo [3/3] Kiem tra ket noi Gemini ...
%PY% lm_gemini.py --kiem-tra
echo.
echo Neu thay dong "Khoa API dung duoc" la xong. Tiep theo: chay CHAY.bat (lam ngay) hoac CAI-LICH.bat (tu chay moi gio).
pause
