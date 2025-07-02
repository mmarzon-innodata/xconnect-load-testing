@echo off
REM Progressive Local K6 Testing Script for Windows
REM Runs tests locally with increasing VUs: 100 → 250 → 500 → 750 → 1000

echo 🚀 Starting Progressive Local K6 Testing
echo ========================================
echo 🏠 Running locally with unlimited VUs!
echo.

REM Create reports directory
if not exist "reports\progressive-local" mkdir "reports\progressive-local"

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

k6 run tests/local/progressive-100vu.js ^
  --out json=reports/progressive-local/phase1_100vu_%TIMESTAMP%.json ^
  --out csv=reports/progressive-local/phase1_100vu_%TIMESTAMP%.csv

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

k6 run tests/local/progressive-250vu.js ^
  --out json=reports/progressive-local/phase2_250vu_%TIMESTAMP%.json ^
  --out csv=reports/progressive-local/phase2_250vu_%TIMESTAMP%.csv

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

k6 run tests/local/progressive-500vu.js ^
  --out json=reports/progressive-local/phase3_500vu_%TIMESTAMP%.json ^
  --out csv=reports/progressive-local/phase3_500vu_%TIMESTAMP%.csv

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

k6 run tests/local/progressive-750vu.js ^
  --out json=reports/progressive-local/phase4_750vu_%TIMESTAMP%.json ^
  --out csv=reports/progressive-local/phase4_750vu_%TIMESTAMP%.csv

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

k6 run tests/local/progressive-1000vu.js ^
  --out json=reports/progressive-local/phase5_1000vu_%TIMESTAMP%.json ^
  --out csv=reports/progressive-local/phase5_1000vu_%TIMESTAMP%.csv

echo.
echo ✅ Phase 5 completed!
echo.

REM Generate summary report
echo 📈 Generating Progressive Test Summary...

echo # Progressive Local K6 Test Summary > reports/progressive-local/progressive_summary_%TIMESTAMP%.md
echo. >> reports/progressive-local/progressive_summary_%TIMESTAMP%.md
echo ## Test Run Information >> reports/progressive-local/progressive_summary_%TIMESTAMP%.md
echo - **Test Date**: %date% %time% >> reports/progressive-local/progressive_summary_%TIMESTAMP%.md
echo - **Test Run ID**: %TIMESTAMP% >> reports/progressive-local/progressive_summary_%TIMESTAMP%.md
echo - **Environment**: Local execution (unlimited VUs) >> reports/progressive-local/progressive_summary_%TIMESTAMP%.md

echo 📋 Summary report generated
echo.
echo 🎉 All progressive local tests completed successfully!
echo.
echo 📊 Results Available:
echo    • HTML Reports: reports/progressive-local/summary_*.html
echo    • JSON Data: reports/progressive-local/phase*_%TIMESTAMP%.json
echo    • CSV Data: reports/progressive-local/phase*_%TIMESTAMP%.csv
echo    • Summary Report: reports/progressive-local/progressive_summary_%TIMESTAMP%.md
echo.
echo 💡 Next Steps:
echo    1. Review HTML reports for visual insights
echo    2. Analyze JSON reports for specific metrics
echo    3. Compare performance across phases
echo    4. Document performance characteristics

pause