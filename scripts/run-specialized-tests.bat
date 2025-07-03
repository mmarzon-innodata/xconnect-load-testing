@echo off
REM Specialized Test Runner - Profile-Only and Job-Only Tests for Windows

echo 🎯 Running Specialized 100 VU Tests
echo ===================================
echo 🏠 Testing profile and job scenarios separately!
echo.

REM Create reports directory
if not exist "reports\specialized" mkdir "reports\specialized"

REM Get timestamp for this test run
for /f "tokens=2 delims==" %%a in ('wmic OS Get localdatetime /value') do set "dt=%%a"
set "TIMESTAMP=%dt:~0,8%_%dt:~8,6%"
echo 📊 Test Run ID: %TIMESTAMP%
echo.

REM Profile-Only Test
echo 👤 Running Profile-Only Test (100 VUs)
echo Duration: ~9 minutes
echo Focus: All profile scenarios only
echo.

k6 run tests/local/profile-only-100vu.js ^
  --out json=reports/specialized/profile_only_100vu_%TIMESTAMP%.json ^
  --out csv=reports/specialized/profile_only_100vu_%TIMESTAMP%.csv

echo.
echo ✅ Profile-only test completed!
echo.

REM Wait between tests
echo ⏳ Waiting 2 minutes before job test...
timeout /t 120 /nobreak >nul

REM Job-Only Test
echo 💼 Running Job-Only Test (100 VUs)
echo Duration: ~9 minutes
echo Focus: All job scenarios only
echo.

k6 run tests/local/job-only-100vu.js ^
  --out json=reports/specialized/job_only_100vu_%TIMESTAMP%.json ^
  --out csv=reports/specialized/job_only_100vu_%TIMESTAMP%.csv

echo.
echo ✅ Job-only test completed!
echo.

REM Generate comparison report
echo 📈 Generating Comparison Report...

echo # Specialized Test Comparison Report > reports/specialized/specialized_comparison_%TIMESTAMP%.md
echo. >> reports/specialized/specialized_comparison_%TIMESTAMP%.md
echo ## Test Run Information >> reports/specialized/specialized_comparison_%TIMESTAMP%.md
echo - **Test Date**: %date% %time% >> reports/specialized/specialized_comparison_%TIMESTAMP%.md
echo - **Test Run ID**: %TIMESTAMP% >> reports/specialized/specialized_comparison_%TIMESTAMP%.md
echo - **Environment**: Local execution >> reports/specialized/specialized_comparison_%TIMESTAMP%.md
echo - **VUs per Test**: 100 >> reports/specialized/specialized_comparison_%TIMESTAMP%.md

echo 📋 Comparison report generated
echo.
echo 🎉 Specialized tests completed successfully!
echo.
echo 📊 Results Available:
echo    • Profile HTML Report: summary_profile_only_100vu_*.html
echo    • Job HTML Report: summary_job_only_100vu_*.html
echo    • JSON Data: reports/specialized/profile_only_100vu_%TIMESTAMP%.json
echo    • JSON Data: reports/specialized/job_only_100vu_%TIMESTAMP%.json
echo    • CSV Data: reports/specialized/*.csv
echo    • Comparison Report: reports/specialized/specialized_comparison_%TIMESTAMP%.md
echo.
echo 💡 Next Steps:
echo    1. Review HTML reports for visual comparison
echo    2. Analyze JSON data for detailed metrics
echo    3. Compare performance characteristics
echo    4. Identify optimization opportunities

pause