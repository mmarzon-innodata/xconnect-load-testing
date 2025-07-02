@echo off
REM Simple 100 VU Test Script with HTML and JSON Reports for Windows

echo 🚀 Starting 100 VU Load Test
echo ================================

REM Create reports directory if it doesn't exist
if not exist "reports" mkdir "reports"

REM Get timestamp for unique filenames
for /f "tokens=2 delims==" %%a in ('wmic OS Get localdatetime /value') do set "dt=%%a"
set "TIMESTAMP=%dt:~0,8%_%dt:~8,6%"

echo 📊 Test Configuration:
echo    • Virtual Users: 100
echo    • Duration: 9 minutes total (2m ramp-up + 5m steady + 2m ramp-down)
echo    • Scenarios: Mixed (Profile 40%%, Search 30%%, Dashboard 20%%, Updates 10%%)
echo.

echo 🏃 Running test...

REM Run K6 test with HTML and JSON output
k6 run --out json=reports/100vu_test_%TIMESTAMP%.json tests/load/100vu-test.js

echo.
echo ✅ Test completed!
echo.
echo 📁 Generated Reports:
echo    • HTML Report: reports/summary_%TIMESTAMP%.html
echo    • JSON Data: reports/100vu_test_%TIMESTAMP%.json
echo.
echo 🎉 100 VU load test completed successfully!

pause