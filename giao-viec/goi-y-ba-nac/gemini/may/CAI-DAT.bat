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
echo [1/3] Cai thu vien google-genai ...
%PY% -m pip install --upgrade --quiet google-genai
if errorlevel 1 (
  echo Cai thu vien bi loi. Chup man hinh gui Claude.
  pause
  exit /b 1
)
echo.
echo [2/3] Khoa API Gemini: tao tai https://aistudio.google.com/apikey
set "KEY="
set /p "KEY=Dan khoa API roi bam Enter (da nhap tu truoc thi de trong, bam Enter): "
if defined KEY (
  setx GEMINI_API_KEY "%KEY%" >nul
  set "GEMINI_API_KEY=%KEY%"
  echo Da luu khoa API cho tai khoan Windows nay.
)
echo.
echo [3/3] Kiem tra ket noi Gemini ...
%PY% chay_goi_y.py --kiem-tra
echo.
echo Thay dong "Khoa API dung duoc" la xong. Tiep theo: bam dup CHAY-THU.bat
pause
