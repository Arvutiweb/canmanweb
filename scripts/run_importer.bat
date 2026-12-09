@echo off
chcp 65001 >nul
cd /d "%~dp0\.."
set "ROOT=%CD%"

echo ============================================
echo Canman Product Import + Auto-Deploy
echo ============================================
echo.

rem Step 1: Run the import pipeline (images -> normalize ODS -> import data)
python "scripts\run_import.py" %*
set "IMPORT_EXIT_CODE=%ERRORLEVEL%"

echo.
echo ============================================
if "%IMPORT_EXIT_CODE%"=="10" (
    echo No spreadsheet command was completed. Nothing to commit or deploy.
    goto :end
) else if not "%IMPORT_EXIT_CODE%"=="0" (
    echo Importer failed with exit code %IMPORT_EXIT_CODE%. No commit/deploy.
    goto :end
) else (
    echo Importer finished successfully.
)

rem Step 2: Stage ONLY data changes (catalog + ODS id->ido markers),
rem         not script files (.py/.bat).
echo.
echo Staging data changes for commit...
git add "src/data/productCatalog/autoProducts.ts" >nul 2>&1
git add "src/data/products" >nul 2>&1
git add "src/data/productCatalog.json" "src/data/productCatalog.ts" "src/data/products.ts" >nul 2>&1
git add "scripts\*.ods" >nul 2>&1

rem Step 3: Commit if there are staged data changes
git diff --cached --quiet >nul 2>&1
if %ERRORLEVEL%==1 (
    echo Committing data changes...
    git commit -m "chore(data): update product catalog from ODS import" >nul 2>&1
    if %ERRORLEVEL%==0 (
        echo Commit created.
    ) else (
        echo Commit failed.
        goto :end
    )
) else (
    echo No data changes to commit.
    goto :end
)

rem Step 4: Push to origin/main -> triggers Vercel deployment
echo.
echo Pushing to origin/main (triggers Vercel deployment)...
git push origin main >nul 2>&1
set "PUSH_EXIT_CODE=%ERRORLEVEL%"
if "%PUSH_EXIT_CODE%"=="0" (
    echo.
    echo ============================================
    echo Pushed. Wait for Vercel deployment to finish.
    echo ============================================
) else (
    echo Push failed with exit code %PUSH_EXIT_CODE%.
)

:end
echo.
pause
if "%IMPORT_EXIT_CODE%"=="10" set "IMPORT_EXIT_CODE=0"
exit /b %IMPORT_EXIT_CODE%
