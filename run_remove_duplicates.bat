@echo off
chcp 65001 >nul
cd /d "%~dp0"
python remove_duplicates.py
pause


