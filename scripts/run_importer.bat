@echo off
chcp 65001 >nul
cd /d "%~dp0"
python "run_import.py" "WPI_Desktops.ods"
set "IMPORT_EXIT_CODE=%ERRORLEVEL%"
echo.
echo ============================================
if "%IMPORT_EXIT_CODE%"=="10" (
    echo No spreadsheet command was completed.
) else if not "%IMPORT_EXIT_CODE%"=="0" (
    echo Importer failed with exit code %IMPORT_EXIT_CODE%.
) else (
    echo Importer finished.
)
echo ============================================
pause
if "%IMPORT_EXIT_CODE%"=="10" set "IMPORT_EXIT_CODE=0"
exit /b %IMPORT_EXIT_CODE%
