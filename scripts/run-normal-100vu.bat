@echo off
REM Normal 100 VU Test Script using Base Config with HTML and JSON Reports for Windows

echo 🚀 Starting Normal 100 VU Load Test (Base Config)
echo ==================================================

REM Create reports directory if it doesn't exist
if not exist "reports" mkdir "reports"

REM Get timestamp for unique filenames
for /f "tokens=2 delims==" %%a in ('wmic OS Get localdatetime /value') do set "dt=%%a"
set "TIMESTAMP=%dt:~0,8%_%dt:~8,6%"

echo 📊 Test Configuration:
echo    • Virtual Users: 100
echo    • Duration: 9 minutes total (2m ramp-up + 5m steady + 2m ramp-down)
echo    • Base URL: Using config/base-config.js
echo    • User ID: Using config/base-config.js
echo    • Session: Using config/base-config.js
echo    • Scenarios: Mixed (Profile 40%%, Search 30%%, Dashboard 20%%, Updates 10%%)
echo.

echo 🏃 Running test with base configuration...

REM Run K6 test with HTML and JSON output
k6 run --out json=reports/normal_100vu_%TIMESTAMP%.json tests/load/normal-100vu.js

echo.
echo ✅ Test completed!
echo.
echo 📁 Generated Reports:
echo    • HTML Report: reports/summary_%TIMESTAMP%.html
echo    • JSON Data: reports/normal_100vu_%TIMESTAMP%.json
echo.
echo 🎉 Normal 100 VU load test completed successfully!
echo.
echo 💡 Next Steps:
echo    • Review HTML report for visual analysis
echo    • Check JSON data for detailed metrics
echo    • Compare with previous test results
echo    • Consider progressive load testing if performance is good

pause