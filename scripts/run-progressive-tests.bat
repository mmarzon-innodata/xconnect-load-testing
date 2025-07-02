@echo off
REM Progressive Load Testing Script for Windows
REM Runs tests from 250 → 500 → 750 → 1000 VUs with detailed reporting

echo 🚀 Starting Progressive Load Testing: 250 → 500 → 750 → 1000 VUs
echo ==================================================

REM Create reports directory if it doesn't exist
if not exist "reports\progressive" mkdir "reports\progressive"

REM Set start time for stage tracking
for /f "tokens=2 delims==" %%a in ('wmic OS Get localdatetime /value') do set "dt=%%a"
set "START_TIME=%dt:~0,14%"

echo 📊 Test 1: Progressive Ramp (Single Test)
echo Duration: ~37 minutes total
echo Stages: 250(8m) → 500(7m) → 750(7m) → 1000(12m) → Ramp Down(3m)

k6 run ^
  --out json=reports/progressive/progressive_ramp_%date:~-4,4%%date:~-10,2%%date:~-7,2%_%time:~0,2%%time:~3,2%%time:~6,2%.json ^
  --out csv=reports/progressive/progressive_ramp_%date:~-4,4%%date:~-10,2%%date:~-7,2%_%time:~0,2%%time:~3,2%%time:~6,2%.csv ^
  tests/progressive/ramp-to-1000.js

echo.
echo ✅ Progressive ramp test completed!
echo.

echo 📊 Test 2: Stage Comparison (Sequential Tests)
echo Duration: ~32 minutes total (4 separate tests)
echo Each stage runs independently for comparison

k6 run ^
  --out json=reports/progressive/stage_comparison_%date:~-4,4%%date:~-10,2%%date:~-7,2%_%time:~0,2%%time:~3,2%%time:~6,2%.json ^
  tests/progressive/stage-comparison.js

echo.
echo ✅ Stage comparison tests completed!
echo.

echo 📈 Generating Summary Report...

REM Generate comparison summary
echo # Progressive Load Test Summary > reports/progressive/test_summary_%date:~-4,4%%date:~-10,2%%date:~-7,2%_%time:~0,2%%time:~3,2%%time:~6,2%.md
echo. >> reports/progressive/test_summary_%date:~-4,4%%date:~-10,2%%date:~-7,2%_%time:~0,2%%time:~3,2%%time:~6,2%.md
echo ## Test Configuration >> reports/progressive/test_summary_%date:~-4,4%%date:~-10,2%%date:~-7,2%_%time:~0,2%%time:~3,2%%time:~6,2%.md
echo - **Test Date**: %date% %time% >> reports/progressive/test_summary_%date:~-4,4%%date:~-10,2%%date:~-7,2%_%time:~0,2%%time:~3,2%%time:~6,2%.md
echo - **Target Loads**: 250 → 500 → 750 → 1000 VUs >> reports/progressive/test_summary_%date:~-4,4%%date:~-10,2%%date:~-7,2%_%time:~0,2%%time:~3,2%%time:~6,2%.md

echo 📋 Summary report generated
echo.
echo 🎉 All progressive load tests completed successfully!
echo.
echo 📁 Check the following locations for results:
echo    • HTML Reports: reports/progressive/*.html
echo    • JSON Data: reports/progressive/*.json
echo    • CSV Data: reports/progressive/*.csv
echo    • Summary: reports/progressive/test_summary_*.md

pause