@echo off
REM Profile Variations Test Runner for Windows - Multiple Profile-Only Test Types

echo 🎯 Running Profile Scenario Variations (100 VUs Each)
echo =====================================================
echo 🏠 Testing different profile operation patterns!
echo.

REM Create reports directory
if not exist "reports\profile-variations" mkdir "reports\profile-variations"

REM Get timestamp for this test run
for /f "tokens=2 delims==" %%a in ('wmic OS Get localdatetime /value') do set "dt=%%a"
set "TIMESTAMP=%dt:~0,8%_%dt:~8,6%"
echo 📊 Test Run ID: %TIMESTAMP%
echo.

REM Test 1: Comprehensive Profile Test (All scenarios)
echo 👤 Test 1: Comprehensive Profile Test (All 11 scenarios)
echo Duration: ~9 minutes
echo Focus: Complete profile functionality coverage
echo.

k6 run tests/local/profile-only-100vu.js ^
  --out json=reports/profile-variations/comprehensive_profile_%TIMESTAMP%.json ^
  --out csv=reports/profile-variations/comprehensive_profile_%TIMESTAMP%.csv

echo.
echo ✅ Comprehensive profile test completed!
echo.

REM Wait between tests
echo ⏳ Waiting 2 minutes before next test...
timeout /t 120 /nobreak >nul

REM Test 2: Profile-Heavy Test (Core operations focus)
echo 🔥 Test 2: Profile-Heavy Test (Core operations focus)
echo Duration: ~9 minutes
echo Focus: Most common profile operations (80%% core operations)
echo.

k6 run tests/local/profile-heavy-100vu.js ^
  --out json=reports/profile-variations/heavy_profile_%TIMESTAMP%.json ^
  --out csv=reports/profile-variations/heavy_profile_%TIMESTAMP%.csv

echo.
echo ✅ Profile-heavy test completed!
echo.

REM Wait between tests
echo ⏳ Waiting 2 minutes before next test...
timeout /t 120 /nobreak >nul

REM Test 3: Profile CRUD Test (Data modification focus)
echo ✏️  Test 3: Profile CRUD Test (Data modification focus)
echo Duration: ~9 minutes
echo Focus: Create/Update/Delete operations (98%% write operations)
echo.

k6 run tests/local/profile-crud-100vu.js ^
  --out json=reports/profile-variations/crud_profile_%TIMESTAMP%.json ^
  --out csv=reports/profile-variations/crud_profile_%TIMESTAMP%.csv

echo.
echo ✅ Profile CRUD test completed!
echo.

REM Wait between tests
echo ⏳ Waiting 2 minutes before final test...
timeout /t 120 /nobreak >nul

REM Test 4: Profile Read-Only Test (Read operations only)
echo 📖 Test 4: Profile Read-Only Test (Read operations only)
echo Duration: ~9 minutes
echo Focus: Read operations only (100%% read operations)
echo.

k6 run tests/local/profile-read-100vu.js ^
  --out json=reports/profile-variations/read_profile_%TIMESTAMP%.json ^
  --out csv=reports/profile-variations/read_profile_%TIMESTAMP%.csv

echo.
echo ✅ Profile read-only test completed!
echo.

REM Generate comparison report
echo 📈 Generating Profile Variations Comparison Report...

echo # Profile Scenario Variations Comparison Report > reports/profile-variations/profile_variations_comparison_%TIMESTAMP%.md
echo. >> reports/profile-variations/profile_variations_comparison_%TIMESTAMP%.md
echo ## Test Run Information >> reports/profile-variations/profile_variations_comparison_%TIMESTAMP%.md
echo - **Test Date**: %date% %time% >> reports/profile-variations/profile_variations_comparison_%TIMESTAMP%.md
echo - **Test Run ID**: %TIMESTAMP% >> reports/profile-variations/profile_variations_comparison_%TIMESTAMP%.md
echo - **Environment**: Local execution >> reports/profile-variations/profile_variations_comparison_%TIMESTAMP%.md
echo - **VUs per Test**: 100 >> reports/profile-variations/profile_variations_comparison_%TIMESTAMP%.md

echo 📋 Comparison report generated
echo.
echo 🎉 All profile variation tests completed successfully!
echo.
echo 📊 Results Available:
echo    • Comprehensive HTML Report: summary_profile_only_100vu_*.html
echo    • Heavy Load HTML Report: summary_profile_heavy_100vu_*.html
echo    • CRUD Focus HTML Report: summary_profile_crud_100vu_*.html
echo    • Read Only HTML Report: summary_profile_read_100vu_*.html
echo    • JSON Data: reports/profile-variations/*_profile_%TIMESTAMP%.json
echo    • CSV Data: reports/profile-variations/*_profile_%TIMESTAMP%.csv
echo    • Comparison Report: reports/profile-variations/profile_variations_comparison_%TIMESTAMP%.md
echo.
echo 💡 Next Steps:
echo    1. Review HTML reports for visual comparison
echo    2. Analyze JSON data for detailed metrics
echo    3. Compare performance characteristics across variations
echo    4. Identify optimization opportunities for each operation type

pause