@echo off
chcp 65001 >nul
cd /d "%~dp0"
python "run_import.py" ^
    "WPI_Arvuti_lisaseadmed.ods" ^
    "WPI_Arvutiosad.ods" ^
    "WPI_Cables.ods" ^
    "WPI_Connect.ods" ^
    "WPI_Desktops.ods" ^
    "WPI_Games.ods" ^
    "WPI_Lisaseadmed.ods" ^
    "WPI_Media.ods" ^
    "WPI_Monitorid.ods" ^
    "WPI_Multimedia.ods" ^
    "WPI_Multimedia1.ods" ^
    "WPI_Notebook_osad.ods" ^
    "WPI_Notebooks.ods" ^
    "WPI_NotebookU.ods" ^
    "WPI_Side.ods" ^
    "WPI_Toiteseadmed.ods" ^
    "WPI_Toonerid.ods" ^
    "WPI_Video.ods" ^
    "WPI_Wifi.ods" ^
    "WPimpnotebookU.ods"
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
