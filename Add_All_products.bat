@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ============================================
echo  Canman Lisa Kõik Tooted + automaatne commit
echo ============================================

:: Kontrollime, et oleme git kataloogis
if not exist ".git" (
    echo HAALETEVE: See ei ole git repositoorium.
    pause
    exit /b 1
)

:: Kontrollime, et Python on saadaval
where python >nul 2>&1
if %errorlevel% neq 0 (
    echo HAALETEVE: Python ei ole PATH-is.
    pause
    exit /b 1
)

:: Käivitame Add_All_products.py
echo.
echo Käivitatakse kõikide toodete lisamine/uuendamine...
python scripts/Add_All_products.py
set IMPORT_ERRORLEVEL=%errorlevel%

if %IMPORT_ERRORLEVEL% neq 0 (
    echo.
    echo ============================================
    echo  Skript LOPPETA koodiga %IMPORT_ERRORLEVEL%.
    echo  Committi ei tehtud.
    echo ============================================
    pause
    exit /b %IMPORT_ERRORLEVEL%
)

echo.
echo ============================================
echo  Skript valmis. Tehakse git commit...
echo ============================================

:: Git add ja commit
git add .
if %errorlevel% neq 0 (
    echo HAALETEVE: git add ebaonnestus.
    pause
    exit /b 1
)

git commit -m "Import: kõikide toodete lisamine/uuendamine ODS-failidest (%DATE% %TIME%)"
if %errorlevel% neq 0 (
    echo HAALETEVE: git commit ebaonnestus.
    pause
    exit /b 1
)

:: Automaatne push, et muudatused saaksid kohe canman.eu-le
git push
if %errorlevel% neq 0 (
    echo.
    echo HOIATUS: Commit tehtud, kuid push ebaonnestus.
    echo  Pushi saab teha hiljem käsitsi: git push
    pause
    exit /b 1
)

echo.
echo ============================================
echo  VALMIS - tooded lisatud/uuendatud, commit ja push tehtud.
echo ============================================
pause