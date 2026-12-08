@echo off
cd /d "%~dp0"
schtasks /create /tn "Lemonmath Gemini ngan hang" /tr "\"%~dp0CHAY.bat\" --lich" /sc hourly /mo 1 /f
if errorlevel 1 (
  echo Khong tao duoc lich chay tu dong.
  pause
  exit /b 1
)
echo.
echo Da tao lich: moi gio Windows tu chay CHAY.bat mot lan (khi may bat va dang dang nhap).
echo Het han muc Gemini trong ngay thi chuong trinh tu nghi, sau 15:10 (gio Viet Nam) lam tiep.
echo Muon tat lich: chay XOA-LICH.bat
pause
