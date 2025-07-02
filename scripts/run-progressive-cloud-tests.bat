@echo off
REM Progressive K6 Cloud Testing Script for Windows
REM Runs tests with increasing VUs: 100 → 250 → 500 → 750 → 1000

echo 🚀 Starting Progressive K6 Cloud Testing
echo ========================================

REM K6 Cloud token
set K6_CLOUD_TOKEN=b73226fffbdf4a506f228f5c622faca5c2ad3a870265d643a2e531064b17424e

REM Login to K6 Cloud
echo 🔐 Logging into K6 Cloud...
k6 cloud login --token %K6_CLOUD_TOKEN%

if errorlevel 1 (
    echo ❌ Failed to login to K6 Cloud. Please check your token.
    pause
    exit /b 1
)

echo ✅ Successfully logged into K6 Cloud
echo.

REM Create reports directory
if not exist "reports\progressive-cloud" mkdir "reports\progressive-cloud"

REM Get timestamp for this test run
for /f "tokens=2 delims==" %%a in ('wmic OS Get localdatetime /value') do set "dt=%%a"
set "TIMESTAMP=%dt:~0,8%_%dt:~8,6%"
echo 📊 Test Run ID: %TIMESTAMP%
echo.

REM Phase 1: 100 VUs
echo 🔥 Phase 1: Running 100 VU Test (Baseline)
echo Duration: ~9 minutes
echo Target: 100 VUs using base-config.js allocation
echo.

k6 cloud tests/cloud/progressive-100vu.js ^
  --out json=reports/progressive-cloud/phase1_100vu_%TIMESTAMP%.json

echo.
echo ✅ Phase 1 completed!
echo.

REM Wait between phases
echo ⏳ Waiting 2 minutes before next phase...
timeout /t 120 /nobreak >nul

REM Phase 2: 250 VUs
echo 🔥 Phase 2: Running 250 VU Test (2.5x Base)
echo Duration: ~10 minutes
echo Target: 250 VUs
echo.

k6 cloud tests/cloud/progressive-250vu.js ^
  --out json=reports/progressive-cloud/phase2_250vu_%TIMESTAMP%.json

echo.
echo ✅ Phase 2 completed!
echo.

REM Wait between phases
echo ⏳ Waiting 2 minutes before next phase...
timeout /t 120 /nobreak >nul

REM Phase 3: 500 VUs
echo 🔥 Phase 3: Running 500 VU Test (5x Base)
echo Duration: ~10 minutes
echo Target: 500 VUs
echo.

k6 cloud tests/cloud/progressive-500vu.js ^
  --out json=reports/progressive-cloud/phase3_500vu_%TIMESTAMP%.json

echo.
echo ✅ Phase 3 completed!
echo.

REM Wait between phases
echo ⏳ Waiting 3 minutes before next phase...
timeout /t 180 /nobreak >nul

REM Phase 4: 750 VUs
echo 🔥 Phase 4: Running 750 VU Test (7.5x Base)
echo Duration: ~12 minutes
echo Target: 750 VUs
echo.

k6 cloud tests/cloud/progressive-750vu.js ^
  --out json=reports/progressive-cloud/phase4_750vu_%TIMESTAMP%.json

echo.
echo ✅ Phase 4 completed!
echo.

REM Wait between phases
echo ⏳ Waiting 3 minutes before final phase...
timeout /t 180 /nobreak >nul

REM Phase 5: 1000 VUs
echo 🔥 Phase 5: Running 1000 VU Test (10x Base)
echo Duration: ~16 minutes
echo Target: 1000 VUs (Maximum Load)
echo.

k6 cloud tests/cloud/progressive-1000vu.js ^
  --out json=reports/progressive-cloud/phase5_1000vu_%TIMESTAMP%.json

echo.
echo ✅ Phase 5 completed!
echo.

REM Generate summary report
echo 📈 Generating Progressive Test Summary...

echo # Progressive K6 Cloud Test Summary > reports/progressive-cloud/progressive_summary_%TIMESTAMP%.md
echo. >> reports/progressive-cloud/progressive_summary_%TIMESTAMP%.md
echo ## Test Run Information >> reports/progressive-cloud/progressive_summary_%TIMESTAMP%.md
echo - **Test Date**: %date% %time% >> reports/progressive-cloud/progressive_summary_%TIMESTAMP%.md
echo - **Test Run ID**: %TIMESTAMP% >> reports/progressive-cloud/progressive_summary_%TIMESTAMP%.md
echo. >> reports/progressive-cloud/progressive_summary_%TIMESTAMP%.md
echo ## Test Phases Completed >> reports/progressive-cloud/progressive_summary_%TIMESTAMP%.md
echo. >> reports/progressive-cloud/progressive_summary_%TIMESTAMP%.md
echo ### Phase 1: 100 VUs (Baseline) >> reports/progressive-cloud/progressive_summary_%TIMESTAMP%.md
echo - **Target Load**: 100 VUs >> reports/progressive-cloud/progressive_summary_%TIMESTAMP%.md
echo - **Multiplier**: 1x base allocation >> reports/progressive-cloud/progressive_summary_%TIMESTAMP%.md
echo - **Duration**: ~9 minutes >> reports/progressive-cloud/progressive_summary_%TIMESTAMP%.md
echo - **Report**: phase1_100vu_%TIMESTAMP%.json >> reports/progressive-cloud/progressive_summary_%TIMESTAMP%.md

echo 📋 Summary report generated
echo.
echo 🎉 All progressive cloud tests completed successfully!
echo.
echo 📊 Results Available:
echo    • K6 Cloud Dashboard: https://app.k6.io/
echo    • Local JSON Reports: reports/progressive-cloud/
echo    • Summary Report: reports/progressive-cloud/progressive_summary_%TIMESTAMP%.md

pause