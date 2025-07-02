@echo off
REM Setup Grafana Stack for K6 Performance Testing - Windows

echo 🚀 Setting up K6 + Grafana + InfluxDB Stack
echo =============================================

REM Check if Docker is installed
docker --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker is not installed. Please install Docker Desktop first.
    pause
    exit /b 1
)

REM Check if Docker Compose is installed
docker-compose --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker Compose is not installed. Please install Docker Compose first.
    pause
    exit /b 1
)

REM Navigate to docker directory
cd docker

REM Create necessary directories
echo 📁 Creating directories...
if not exist "grafana\provisioning\datasources" mkdir "grafana\provisioning\datasources"
if not exist "grafana\provisioning\dashboards" mkdir "grafana\provisioning\dashboards"
if not exist "grafana\dashboards" mkdir "grafana\dashboards"
if not exist "..\reports" mkdir "..\reports"

REM Copy environment template if it doesn't exist
if not exist ".env" (
    echo 📋 Creating environment file...
    copy "..\.env.example" ".env"
    echo ⚠️  Please edit docker\.env file with your K6 Cloud credentials:
    echo    • K6_CLOUD_TOKEN=your_token_here
    echo    • K6_CLOUD_PROJECT_ID=your_project_id
)

REM Start the stack
echo 🐳 Starting Grafana stack...
docker-compose -f grafana-stack.yml up -d

REM Wait for services to be ready
echo ⏳ Waiting for services to start...
timeout /t 30 /nobreak >nul

REM Check if services are running
echo 🔍 Checking service status...
docker-compose -f grafana-stack.yml ps | findstr "Up" >nul
if not errorlevel 1 (
    echo ✅ Services are running!
    echo.
    echo 🌐 Access URLs:
    echo    • Grafana Dashboard: http://localhost:3000
    echo      - Username: admin
    echo      - Password: admin
    echo    • InfluxDB: http://localhost:8086
    echo      - Database: k6
    echo      - Username: k6user
    echo      - Password: k6pass
    echo.
    echo 📊 K6 Dashboard will be available at:
    echo    http://localhost:3000/d/k6-performance/k6-performance-dashboard
    echo.
    echo 🚀 Ready to run tests with:
    echo    scripts\run-grafana-cloud-test.bat
) else (
    echo ❌ Some services failed to start. Check logs with:
    echo    docker-compose -f grafana-stack.yml logs
)

pause