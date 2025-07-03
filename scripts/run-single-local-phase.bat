@echo off
REM Single Phase Local K6 Test Runner for Windows
REM Usage: run-single-local-phase.bat [phase_number]
REM Example: run-single-local-phase.bat 1

set PHASE=%1
if "%PHASE%"=="" set PHASE=1

echo 🚀 Running Single Local K6 Test - Phase %PHASE%
echo ==============================================
echo 🏠 Running locally with unlimited VUs!
echo.

REM Create reports directory
if not exist "reports" mkdir "reports"
if not exist "reports\progressive-local" mkdir "reports\progressive-local"

REM Get timestamp
for /f "tokens=2 delims==" %%a in ('wmic OS Get localdatetime /value') do set "dt=%%a"
set "TIMESTAMP=%dt:~0,8%_%dt:~8,6%"

if "%PHASE%"=="1" (
    echo 🔥 Running Phase 1: 100 VU Test (Baseline)
    k6 run tests/local/progressive-100vu.js ^
      --out json=reports/progressive-local/phase1_100vu_%TIMESTAMP%.json
) else if "%PHASE%"=="2" (
    echo 🔥 Running Phase 2: 250 VU Test (2.5x Base)
    k6 run tests/local/progressive-250vu.js ^
      --out json=reports/progressive-local/phase2_250vu_%TIMESTAMP%.json
) else if "%PHASE%"=="3" (
    echo 🔥 Running Phase 3: 500 VU Test (5x Base)
    k6 run tests/local/progressive-500vu.js ^
      --out json=reports/progressive-local/phase3_500vu_%TIMESTAMP%.json
) else if "%PHASE%"=="4" (
    echo 🔥 Running Phase 4: 750 VU Test (7.5x Base)
    k6 run tests/local/progressive-750vu.js ^
      --out json=reports/progressive-local/phase4_750vu_%TIMESTAMP%.json
) else if "%PHASE%"=="5" (
    echo 🔥 Running Phase 5: 1000 VU Test (10x Base)
    k6 run tests/local/progressive-1000vu.js ^
      --out json=reports/progressive-local/phase5_1000vu_%TIMESTAMP%.json
) else (
    echo ❌ Invalid phase number. Use 1-5.
    pause
    exit /b 1
)

echo.
echo ✅ Phase %PHASE% completed!
echo 📁 Local reports: reports/progressive-local/
echo 📁 HTML report: summary_%TIMESTAMP%.html

pause