@echo off
REM Test Data Validation Script for Windows

echo 🔍 Validating Test Data Setup
echo =============================

REM Check if data files exist
echo 📁 Checking data files...

if exist "data\search_terms.csv" (
    echo ✅ search_terms.csv found
    echo    Content preview:
    type "data\search_terms.csv" | more +1 | findstr /n "^" | findstr "1: 2: 3:"
    for /f %%i in ('type "data\search_terms.csv" ^| find /c /v ""') do echo    Total lines: %%i
) else (
    echo ❌ search_terms.csv not found in data\ directory
)

echo.

if exist "data\jobs.csv" (
    echo ✅ jobs.csv found
    echo    Content preview:
    type "data\jobs.csv" | more +1 | findstr /n "^" | findstr "1: 2: 3:"
    for /f %%i in ('type "data\jobs.csv" ^| find /c /v ""') do echo    Total lines: %%i
) else (
    echo ❌ jobs.csv not found in data\ directory
)

echo.

REM Check for upload files
echo 📁 Checking upload files...

if exist "data\uploads" (
    echo ✅ Upload directory found: data\uploads
    if exist "data\uploads\Glowing Violet Prism_simple_compose.png" (
        echo    ✅ Photo file found
    ) else (
        echo    ❌ Photo file not found
    )
    
    if exist "data\uploads\[Marvin_Marzon] CV 2025.pdf" (
        echo    ✅ Document file found
    ) else (
        echo    ❌ Document file not found
    )
) else (
    echo ⚠️  Upload directory not found: data\uploads
)

echo.

REM Run data validation test
echo 🧪 Running data validation test...
k6 run tests/smoke/data-validation.js

echo.
echo ✅ Data validation completed!
echo.
echo 💡 Next steps:
echo    1. If files are missing, place them in the data\ directory
echo    2. Run progressive tests with: scripts\run-progressive-local-tests.bat
echo    3. Or run cloud tests with: scripts\run-progressive-cloud-tests.bat

pause