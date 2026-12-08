@echo off
chcp 65001 >nul
cd /d "%~dp0"
set "PY="
where py >nul 2>nul && set "PY=py -3"
if not defined PY ( where python >nul 2>nul && set "PY=python" )
if not defined PY (
  echo Chua tim thay Python. Chay CAI-DAT.bat truoc.
  pause
  exit /b 1
)
%PY% -c "import pymupdf, pikepdf, docx, fontTools" >nul 2>nul
if errorlevel 1 (
  echo Cai thu vien lam sach PDF va Word ^(mot lan^) ...
  %PY% -m pip install --upgrade --quiet pymupdf pikepdf python-docx fonttools
  if errorlevel 1 (
    echo Cai thu vien bi loi. Chup man hinh gui Claude.
    pause
    exit /b 1
  )
  %PY% -m pip install --upgrade --quiet pywin32 >nul 2>nul
)
%PY% lam_sach.py %*
echo.
echo Ket qua: thu muc tai-lieu-sach ^(xem bao-cao-lam-sach.txt^). Xong thi nhan Claude "xem tai lieu sach".
pause
