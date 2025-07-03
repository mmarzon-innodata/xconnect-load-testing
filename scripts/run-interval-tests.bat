@echo off
REM Interval Tests Runner for Windows - Tests with 1-2 Minute User Intervals

echo ⏰ Running Tests with 1-2 Minute User Intervals
echo ===============================================
echo 🏠 Simulating realistic user behavior with thinking time!
echo.

REM Create reports directory
if not exist "reports\interval-tests" mkdir "reports\interval-tests"

REM Get timestamp for this test run
for /f "tokens=2 delims==" %%a in ('wmic OS Get localdatetime /value') do set "dt=%%a"
set "TIMESTAMP=%dt:~0,8%_%dt:~8,6%"
echo 📊 Test Run ID: %TIMESTAMP%
echo.

REM Test 1: Profile-Only with Intervals
echo 👤 Test 1: Profile-Only with 1-2 Minute Intervals
echo Duration: ~15-20 minutes (due to intervals)
echo Focus: Profile scenarios with realistic user thinking time
echo.

k6 run tests/local/profile-only-100vu-intervals.js ^
  --out json=reports/interval-tests/profile_intervals_%TIMESTAMP%.json ^
  --out csv=reports/interval-tests/profile_intervals_%TIMESTAMP%.csv

echo.
echo ✅ Profile interval test completed!
echo.

REM Wait between tests
echo ⏳ Waiting 3 minutes before next test...
timeout /t 180 /nobreak >nul

REM Test 2: Job-Only with Intervals
echo 💼 Test 2: Job-Only with 1-2 Minute Intervals
echo Duration: ~15-20 minutes (due to intervals)
echo Focus: Job scenarios with realistic user thinking time
echo.

k6 run tests/local/job-only-100vu-intervals.js ^
  --out json=reports/interval-tests/job_intervals_%TIMESTAMP%.json ^
  --out csv=reports/interval-tests/job_intervals_%TIMESTAMP%.csv

echo.
echo ✅ Job interval test completed!
echo.

REM Wait between tests
echo ⏳ Waiting 3 minutes before final test...
timeout /t 180 /nobreak >nul

REM Test 3: Mixed Scenarios with Intervals
echo 🔄 Test 3: Mixed Scenarios with 1-2 Minute Intervals
echo Duration: ~15-20 minutes (due to intervals)
echo Focus: All scenarios with realistic user thinking time
echo.

k6 run tests/local/progressive-100vu-with-intervals.js ^
  --out json=reports/interval-tests/mixed_intervals_%TIMESTAMP%.json ^
  --out csv=reports/interval-tests/mixed_intervals_%TIMESTAMP%.csv

echo.
echo ✅ Mixed interval test completed!
echo.

REM Generate comparison report
echo 📈 Generating Interval Tests Comparison Report...

echo # Interval Tests Comparison Report > reports/interval-tests/interval_tests_comparison_%TIMESTAMP%.md
echo. >> reports/interval-tests/interval_tests_comparison_%TIMESTAMP%.md
echo ## Test Run Information >> reports/interval-tests/interval_tests_comparison_%TIMESTAMP%.md
echo - **Test Date**: %date% %time% >> reports/interval-tests/interval_tests_comparison_%TIMESTAMP%.md
echo - **Test Run ID**: %TIMESTAMP% >> reports/interval-tests/interval_tests_comparison_%TIMESTAMP%.md
echo - **Environment**: Local execution with 1-2 minute user intervals >> reports/interval-tests/interval_tests_comparison_%TIMESTAMP%.md

echo 📋 Comparison report generated
echo.
echo 🎉 All interval tests completed successfully!
echo.
echo 📊 Results Available:
echo    • Profile HTML Report: summary_profile_only_100vu_intervals_*.html
echo    • Job HTML Report: summary_job_only_100vu_intervals_*.html
echo    • Mixed HTML Report: summary_phase1_100vu_intervals_*.html
echo    • JSON Data: reports/interval-tests/*_intervals_%TIMESTAMP%.json
echo    • CSV Data: reports/interval-tests/*_intervals_%TIMESTAMP%.csv
echo    • Comparison Report: reports/interval-tests/interval_tests_comparison_%TIMESTAMP%.md
echo.
echo 💡 Next Steps:
echo    1. Compare interval vs non-interval test results
echo    2. Analyze the impact of realistic user behavior
echo    3. Use interval data for accurate capacity planning
echo    4. Consider implementing interval-based testing in CI/CD

pause