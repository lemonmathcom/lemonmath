@echo off
chcp 65001 >nul
cd /d "%~dp0"
set "PY="
where py >nul 2>nul && set "PY=py -3"
if not defined PY ( where python >nul 2>nul && set "PY=python" )
if not defined PY (
  echo Chua tim thay Python. Chay CAI-DAT.bat truoc.
  if /i not "%~1"=="--lich" pause
  exit /b 1
)
%PY% lm_gemini.py %*
if /i not "%~1"=="--lich" pause
