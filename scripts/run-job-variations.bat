@echo off
REM Job Variations Test Runner for Windows - Multiple Job-Only Test Types

echo 💼 Running Job Scenario Variations (100 VUs Each)
echo =================================================
echo 🏠 Testing different job operation patterns!
echo.

REM Create reports directory
if not exist "reports\job-variations" mkdir "reports\job-variations"

REM Get timestamp for this test run
for /f "tokens=2 delims==" %%a in ('wmic OS Get localdatetime /value') do set "dt=%%a"
set "TIMESTAMP=%dt:~0,8%_%dt:~8,6%"
echo 📊 Test Run ID: %TIMESTAMP%
echo.

REM Test 1: Comprehensive Job Test (All scenarios)
echo 💼 Test 1: Comprehensive Job Test (All 5 scenarios)
echo Duration: ~9 minutes
echo Focus: Complete job functionality coverage
echo.

k6 run tests/local/job-only-100vu.js ^
  --out json=reports/job-variations/comprehensive_job_%TIMESTAMP%.json ^
  --out csv=reports/job-variations/comprehensive_job_%TIMESTAMP%.csv

echo.
echo ✅ Comprehensive job test completed!
echo.

REM Wait between tests
echo ⏳ Waiting 2 minutes before next test...
timeout /t 120 /nobreak >nul

REM Test 2: Job-Heavy Test (Core operations focus)
echo 🔥 Test 2: Job-Heavy Test (Core operations focus)
echo Duration: ~9 minutes
echo Focus: Most common job operations (80%% dashboard + search)
echo.

k6 run tests/local/job-heavy-100vu.js ^
  --out json=reports/job-variations/heavy_job_%TIMESTAMP%.json ^
  --out csv=reports/job-variations/heavy_job_%TIMESTAMP%.csv

echo.
echo ✅ Job-heavy test completed!
echo.

REM Wait between tests
echo ⏳ Waiting 2 minutes before next test...
timeout /t 120 /nobreak >nul

REM Test 3: Job Search Test (Search and browse focus)
echo 🔍 Test 3: Job Search Test (Search and browse focus)
echo Duration: ~9 minutes
echo Focus: Search operations (80%% search + browse)
echo.

k6 run tests/local/job-search-100vu.js ^
  --out json=reports/job-variations/search_job_%TIMESTAMP%.json ^
  --out csv=reports/job-variations/search_job_%TIMESTAMP%.csv

echo.
echo ✅ Job search test completed!
echo.

REM Wait between tests
echo ⏳ Waiting 2 minutes before next test...
timeout /t 120 /nobreak >nul

REM Test 4: Job Actions Test (Application and save focus)
echo ⚡ Test 4: Job Actions Test (Application and save focus)
echo Duration: ~9 minutes
echo Focus: Action operations (50%% apply + save actions)
echo.

k6 run tests/local/job-actions-100vu.js ^
  --out json=reports/job-variations/actions_job_%TIMESTAMP%.json ^
  --out csv=reports/job-variations/actions_job_%TIMESTAMP%.csv

echo.
echo ✅ Job actions test completed!
echo.

REM Wait between tests
echo ⏳ Waiting 2 minutes before final test...
timeout /t 120 /nobreak >nul

REM Test 5: Job Dashboard Test (Dashboard operations only)
echo 📊 Test 5: Job Dashboard Test (Dashboard operations only)
echo Duration: ~9 minutes
echo Focus: Dashboard operations (100%% complex AJAX dashboard)
echo.

k6 run tests/local/job-dashboard-100vu.js ^
  --out json=reports/job-variations/dashboard_job_%TIMESTAMP%.json ^
  --out csv=reports/job-variations/dashboard_job_%TIMESTAMP%.csv

echo.
echo ✅ Job dashboard test completed!
echo.

REM Generate comparison report
echo 📈 Generating Job Variations Comparison Report...

echo # Job Scenario Variations Comparison Report > reports/job-variations/job_variations_comparison_%TIMESTAMP%.md
echo. >> reports/job-variations/job_variations_comparison_%TIMESTAMP%.md
echo ## Test Run Information >> reports/job-variations/job_variations_comparison_%TIMESTAMP%.md
echo - **Test Date**: %date% %time% >> reports/job-variations/job_variations_comparison_%TIMESTAMP%.md
echo - **Test Run ID**: %TIMESTAMP% >> reports/job-variations/job_variations_comparison_%TIMESTAMP%.md
echo - **Environment**: Local execution >> reports/job-variations/job_variations_comparison_%TIMESTAMP%.md
echo - **VUs per Test**: 100 >> reports/job-variations/job_variations_comparison_%TIMESTAMP%.md

echo 📋 Comparison report generated
echo.
echo 🎉 All job variation tests completed successfully!
echo.
echo 📊 Results Available:
echo    • Comprehensive HTML Report: summary_job_only_100vu_*.html
echo    • Heavy Load HTML Report: summary_job_heavy_100vu_*.html
echo    • Search Focus HTML Report: summary_job_search_100vu_*.html
echo    • Actions Focus HTML Report: summary_job_actions_100vu_*.html
echo    • Dashboard Only HTML Report: summary_job_dashboard_100vu_*.html
echo    • JSON Data: reports/job-variations/*_job_%TIMESTAMP%.json
echo    • CSV Data: reports/job-variations/*_job_%TIMESTAMP%.csv
echo    • Comparison Report: reports/job-variations/job_variations_comparison_%TIMESTAMP%.md
echo.
echo 💡 Next Steps:
echo    1. Review HTML reports for visual comparison
echo    2. Analyze JSON data for detailed metrics
echo    3. Compare performance characteristics across variations
echo    4. Identify optimization opportunities for each operation type

pause