@echo off
REM Run K6 test with local Grafana monitoring and cloud reporting - Windows

echo 🚀 Running K6 Test with Grafana Local + Cloud Reporting
echo ========================================================

REM Check if .env file exists
if not exist "docker\.env" (
    echo ❌ Environment file not found. Please run setup-grafana-stack.bat first.
    pause
    exit /b 1
)

REM Create reports directory
if not exist "reports" mkdir "reports"

REM Get timestamp for unique filenames
for /f "tokens=2 delims==" %%a in ('wmic OS Get localdatetime /value') do set "dt=%%a"
set "TIMESTAMP=%dt:~0,8%_%dt:~8,6%"

echo.
echo 📊 Test Configuration:
echo    • Virtual Users: 100
echo    • Duration: 9 minutes
echo    • Local Monitoring: InfluxDB + Grafana
echo    • Cloud Reporting: Check docker\.env for credentials
echo    • JSON Report: reports/grafana_cloud_%TIMESTAMP%.json
echo.

echo 🏃 Starting test...
echo    • Monitor real-time: http://localhost:3000/d/k6-performance/k6-performance-dashboard
echo    • Cloud results: https://app.k6.io/ (if credentials configured)
echo.

REM Run K6 test with multiple outputs
k6 run ^
  --out influxdb=http://localhost:8086/k6 ^
  --out cloud ^
  --out json=reports/grafana_cloud_%TIMESTAMP%.json ^
  tests/load/grafana-cloud-100vu.js

echo.
echo ✅ Test completed!
echo.
echo 📁 Results Available:
echo    • Local Grafana: http://localhost:3000/d/k6-performance/k6-performance-dashboard
echo    • HTML Report: reports/summary_%TIMESTAMP%.html
echo    • JSON Data: reports/grafana_cloud_%TIMESTAMP%.json
echo    • Cloud Dashboard: https://app.k6.io/ (if configured)
echo.
echo 🎉 Test completed successfully!
echo.
echo 💡 Next Steps:
echo    • Review real-time metrics in Grafana
echo    • Check cloud dashboard for detailed analysis
echo    • Compare results with previous runs
echo    • Scale up to progressive load testing if performance is good

pause