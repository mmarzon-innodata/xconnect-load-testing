@echo off
REM Run All Progressive Phases Individually with HTML Reports for Windows
REM Each phase generates its own HTML report for easy comparison

echo 🚀 Running All Progressive Local Phases Individually
echo ====================================================
echo 🏠 Each phase will generate its own HTML report!
echo.

REM Create reports directory
if not exist "reports" mkdir "reports"
if not exist "reports\progressive-local" mkdir "reports\progressive-local"

REM Get timestamp for this test run
for /f "tokens=2 delims==" %%a in ('wmic OS Get localdatetime /value') do set "dt=%%a"
set "TIMESTAMP=%dt:~0,8%_%dt:~8,6%"
echo 📊 Test Run ID: %TIMESTAMP%
echo.

REM Phase 1: 100 VUs
echo 🔥 Phase 1: Running 100 VU Test (Baseline)
echo Duration: ~9 minutes
echo Report: summary_phase1_100vu_TIMESTAMP.html
echo.

k6 run tests/local/progressive-100vu.js

echo.
echo ✅ Phase 1 completed!
echo.

REM Phase 2: 250 VUs
echo 🔥 Phase 2: Running 250 VU Test (2.5x Base)
echo Duration: ~10 minutes
echo Report: summary_phase2_250vu_TIMESTAMP.html
echo.

k6 run tests/local/progressive-250vu.js

echo.
echo ✅ Phase 2 completed!
echo.

REM Phase 3: 500 VUs
echo 🔥 Phase 3: Running 500 VU Test (5x Base)
echo Duration: ~10 minutes
echo Report: summary_phase3_500vu_TIMESTAMP.html
echo.

k6 run tests/local/progressive-500vu.js

echo.
echo ✅ Phase 3 completed!
echo.

REM Phase 4: 750 VUs
echo 🔥 Phase 4: Running 750 VU Test (7.5x Base)
echo Duration: ~12 minutes
echo Report: summary_phase4_750vu_TIMESTAMP.html
echo.

k6 run tests/local/progressive-750vu.js

echo.
echo ✅ Phase 4 completed!
echo.

REM Phase 5: 1000 VUs
echo 🔥 Phase 5: Running 1000 VU Test (10x Base)
echo Duration: ~16 minutes
echo Report: summary_phase5_1000vu_TIMESTAMP.html
echo.

k6 run tests/local/progressive-1000vu.js

echo.
echo ✅ Phase 5 completed!
echo.

echo 🎉 All progressive phases completed successfully!
echo.
echo 📊 HTML Reports Generated:
echo    • summary_phase1_100vu_*.html
echo    • summary_phase2_250vu_*.html
echo    • summary_phase3_500vu_*.html
echo    • summary_phase4_750vu_*.html
echo    • summary_phase5_1000vu_*.html
echo.
echo 💡 Next Steps:
echo    1. Open each HTML report in your browser
echo    2. Compare performance metrics across phases
echo    3. Identify performance degradation points
echo    4. Document findings for capacity planning

pause