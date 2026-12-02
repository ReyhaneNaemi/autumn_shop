@echo off
chcp 65001 >nul
title Autumn Shop - Task Manager
color 0C

:menu
cls
echo =======================================================
echo             🍂 AUTUMN SHOP - DEV MANAGER 🍂
echo =======================================================
echo.
echo   [1] Run Server       (اجرای سرور)
echo   [2] Makemigrations   (ساخت مایگریشن)
echo   [3] Migrate          (اعمال مایگریشن)
echo   [4] Make + Migrate   (هر دو با هم)
echo   [5] Create Superuser (ساخت کاربر ادمین)
echo   [0] Exit             (خروج)
echo.
echo =======================================================
set /p choice="👉 لطفا یک گزینه را انتخاب کنید (0-5): "

if "%choice%"=="1" goto runserver
if "%choice%"=="2" goto makemigrations
if "%choice%"=="3" goto migrate
if "%choice%"=="4" goto makemigrate
if "%choice%"=="5" goto superuser
if "%choice%"=="0" exit
goto menu

:runserver
cls
echo.
echo 🚀 در حال اجرای سرور...
echo (برای توقف سرور کلیدهای Ctrl+C را بزنید)
echo.
uv run manage.py runserver
echo.
echo سرور متوقف شد.
pause
goto menu

:makemigrations
cls
echo.
echo 🛠️ در حال ساخت مایگریشن ها...
echo.
uv run manage.py makemigrations
echo.
pause
goto menu

:migrate
cls
echo.
echo ⚙️ در حال اعمال مایگریشن ها روی دیتابیس...
echo.
uv run manage.py migrate
echo.
pause
goto menu

:makemigrate
cls
echo.
echo 🛠️ در حال ساخت مایگریشن ها...
uv run manage.py makemigrations
echo.
echo ⚙️ در حال اعمال مایگریشن ها روی دیتابیس...
uv run manage.py migrate
echo.
echo ✅ هر دو عملیات با موفقیت انجام شد.
pause
goto menu

:superuser
cls
echo.
echo 👤 ساخت کاربر ادمین (Superuser)
echo.
uv run manage.py createsuperuser
echo.
pause
goto menu