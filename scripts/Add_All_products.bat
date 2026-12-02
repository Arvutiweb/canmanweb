@echo off
chcp 65001 >nul
cd /d "%~dp0"
python "Add_All_products.py"
set "ADD_ALL_EXIT_CODE=%ERRORLEVEL%"
echo.
if "%ADD_ALL_EXIT_CODE%"=="0" (
    echo All products import finished successfully.
) else (
    echo All products import failed with exit code %ADD_ALL_EXIT_CODE%.
)
pause
exit /b %ADD_ALL_EXIT_CODE%