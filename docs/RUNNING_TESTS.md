# Running K6 Performance Tests - Detailed Guide

This guide provides comprehensive instructions for executing K6 performance tests in various scenarios and environments.

## 📋 Prerequisites

### System Requirements
- **K6 Binary**: Install from [k6.io](https://k6.io/docs/getting-started/installation/)
- **Node.js** (optional): For advanced scripting and utilities
- **Docker** (optional): For containerized execution
- **Minimum RAM**: 4GB (8GB+ recommended for stress tests)
- **CPU**: Multi-core recommended for high-load tests

### Installation

#### Option 1: Direct K6 Installation
```bash
# macOS (Homebrew)
brew install k6

# Windows (Chocolatey)
choco install k6

# Linux (Debian/Ubuntu)
sudo gpg -k
sudo gpg --no-default-keyring --keyring /usr/share/keyrings/k6-archive-keyring.gpg --keyserver hkp://keyserver.ubuntu.com:80 --recv-keys C5AD17C747E3415A3642D57D77C6C491D6AC1D69
echo "deb [signed-by=/usr/share/keyrings/k6-archive-keyring.gpg] https://dl.k6.io/deb stable main" | sudo tee /etc/apt/sources.list.d/k6.list
sudo apt-get update
sudo apt-get install k6

# Verify installation
k6 version
```

#### Option 2: Docker Installation
```bash
# Pull K6 image
docker pull grafana/k6:latest

# Verify installation
docker run --rm grafana/k6:latest version
```

## 🎯 Test Execution Methods

### Method 1: Local Execution

#### Basic Test Runs
```bash
# Navigate to project directory
cd k6-performance-tests

# Run smoke test (recommended first step)
k6 run tests/smoke/basic-validation.js

# Run load test with default configuration
k6 run tests/load/globalSourcing.js

# Run stress test to find breaking points
k6 run tests/stress/breaking-point.js
```

#### Advanced Local Execution
```bash
# Custom virtual users and duration
k6 run --vus 50 --duration 10m tests/load/globalSourcing.js

# Run with environment variables
k6 run -e USER_ID=1234 -e FREELANCER_ID=5678 tests/load/globalSourcing.js

# Run specific scenario
k6 run -e K6_SCENARIO=userProfile tests/load/globalSourcing.js

# Run with custom thresholds
k6 run --threshold http_req_duration=p(95)<2000 tests/load/globalSourcing.js

# Run single iteration for debugging
k6 run --iterations 1 --vus 1 tests/load/globalSourcing.js

# Verbose output for troubleshooting
k6 run --verbose tests/load/globalSourcing.js

# HTTP debug mode
k6 run --http-debug tests/load/globalSourcing.js
```

### Method 2: Docker Execution

#### Setup Docker Environment
```bash
# Navigate to docker directory
cd k6-performance-tests/docker

# Copy environment template
cp ../.env.example .env

# Edit environment variables
nano .env
```

#### Docker Compose Commands
```bash
# Run smoke tests
docker-compose up k6-smoke

# Run load tests
docker-compose up k6

# Run stress tests
docker-compose up k6-stress

# Run in background
docker-compose up -d k6

# View real-time logs
docker-compose logs -f k6

# Stop running tests
docker-compose stop

# Clean up containers
docker-compose down
```

#### Custom Docker Commands
```bash
# Run specific test file
docker-compose run k6 run tests/spike/traffic-surge.js

# Run with custom environment
docker-compose run -e USER_ID=9999 k6 run tests/load/globalSourcing.js

# Mount custom volume
docker run --rm -v $(pwd):/app grafana/k6:latest run /app/tests/endurance/long-term-stability.js

# Interactive container for debugging
docker-compose run k6 sh
```

## 🔧 Configuration Options

### Environment Variables

#### Core Variables
```bash
# User identification
export USER_ID=1778
export FREELANCER_ID=6514
export SESSION_ID=5v548mmtqmuvs0pli4qp4fir0b

# Test configuration
export K6_SCENARIO=userProfile
export LIGHT_LOAD=5
export MEDIUM_LOAD=25
export HEAVY_LOAD=100
```

#### Load Configuration
```bash
# Virtual user settings
export PEAK_LOAD=250
export STRESS_LOAD=500

# Duration settings
export RAMP_UP_DURATION=2m
export STEADY_DURATION=10m
export RAMP_DOWN_DURATION=1m
export SOAK_DURATION=30m
```

#### Performance Thresholds
```bash
# Response time limits (milliseconds)
export RESPONSE_TIME_95=2000
export RESPONSE_TIME_99=5000

# Error rate limits (decimal)
export ERROR_RATE=0.05

# Throughput requirements
export MIN_THROUGHPUT=100
```

### Command Line Options

#### Load Control
```bash
# Virtual users
--vus 10                    # Constant 10 virtual users
--vus 1 --duration 30s      # 1 user for 30 seconds
--iterations 100            # Run exactly 100 iterations

# Stages (ramping)
--stage 2m:10,5m:20,2m:0   # Ramp to 10, then 20, then 0
```

#### Output Control
```bash
# Output formats
--out json=results.json     # JSON output
--out csv=results.csv       # CSV output
--out influxdb=http://localhost:8086/k6  # InfluxDB

# Multiple outputs
--out json=results.json --out csv=results.csv
```

#### Debugging Options
```bash
--verbose                   # Verbose output
--http-debug               # HTTP request/response details
--no-color                 # Disable colored output
--quiet                    # Minimal output
```

## 📊 Test Scenarios

### Scenario Selection

#### Profile Scenarios
```bash
# User profile management
k6 run -e K6_SCENARIO=userProfile tests/load/globalSourcing.js
k6 run -e K6_SCENARIO=updateProfile tests/load/globalSourcing.js
k6 run -e K6_SCENARIO=uploadPhoto tests/load/globalSourcing.js
k6 run -e K6_SCENARIO=publicView tests/load/globalSourcing.js
k6 run -e K6_SCENARIO=profileOverview tests/load/globalSourcing.js

# Profile details
k6 run -e K6_SCENARIO=language tests/load/globalSourcing.js
k6 run -e K6_SCENARIO=workPreference tests/load/globalSourcing.js
k6 run -e K6_SCENARIO=education tests/load/globalSourcing.js
k6 run -e K6_SCENARIO=bankInfo tests/load/globalSourcing.js
k6 run -e K6_SCENARIO=documents tests/load/globalSourcing.js
k6 run -e K6_SCENARIO=saveICAP tests/load/globalSourcing.js
```

#### Job Scenarios
```bash
# Job browsing and management
k6 run -e K6_SCENARIO=findWork tests/load/globalSourcing.js
k6 run -e K6_SCENARIO=searchJobs tests/load/globalSourcing.js
k6 run -e K6_SCENARIO=jobInfo tests/load/globalSourcing.js
k6 run -e K6_SCENARIO=applyJob tests/load/globalSourcing.js
k6 run -e K6_SCENARIO=saveJob tests/load/globalSourcing.js
```

### Load Patterns

#### Smoke Testing (Validation)
```bash
# Basic functionality check
k6 run tests/smoke/basic-validation.js

# Quick scenario validation
k6 run --vus 1 --duration 30s tests/load/globalSourcing.js
```

#### Load Testing (Normal Usage)
```bash
# Baseline performance
k6 run tests/load/globalSourcing.js

# Custom load levels
k6 run --vus 25 --duration 10m tests/load/globalSourcing.js
k6 run --stage 2m:10,10m:25,2m:0 tests/load/globalSourcing.js
```

#### Stress Testing (Breaking Point)
```bash
# Find system limits
k6 run tests/stress/breaking-point.js

# Custom stress levels
k6 run --stage 2m:50,5m:100,5m:200,10m:200,3m:0 tests/load/globalSourcing.js
```

#### Spike Testing (Traffic Surges)
```bash
# Sudden load increases
k6 run tests/spike/traffic-surge.js

# Custom spike pattern
k6 run --stage 1m:5,30s:100,2m:100,30s:5,1m:5 tests/load/globalSourcing.js
```

#### Endurance Testing (Long-term Stability)
```bash
# Extended duration testing
k6 run tests/endurance/long-term-stability.js

# Custom endurance test
k6 run --vus 20 --duration 2h tests/load/globalSourcing.js
```

## 📈 Monitoring and Analysis

### Real-time Monitoring

#### Console Output
```bash
# Standard output with metrics
k6 run tests/load/globalSourcing.js

# Minimal output
k6 run --quiet tests/load/globalSourcing.js

# Detailed output
k6 run --verbose tests/load/globalSourcing.js
```

#### External Monitoring
```bash
# InfluxDB + Grafana
k6 run --out influxdb=http://localhost:8086/k6 tests/load/globalSourcing.js

# Prometheus
k6 run --out experimental-prometheus-rw tests/load/globalSourcing.js

# StatsD
k6 run --out statsd tests/load/globalSourcing.js
```

### Report Generation

#### Built-in Reports
```bash
# HTML report (automatic)
k6 run tests/load/globalSourcing.js
# Creates: reports/summary_YYYYMMDD_HHMMSS.html

# JSON output for analysis
k6 run --out json=results.json tests/load/globalSourcing.js

# CSV for spreadsheet analysis
k6 run --out csv=results.csv tests/load/globalSourcing.js
```

#### Custom Analysis
```bash
# Extract metrics with jq
cat results.json | jq '.metrics.http_req_duration.values'

# Calculate percentiles
cat results.json | jq '.metrics.http_req_duration.values.p95'

# Error analysis
cat results.json | jq '.metrics.http_req_failed.values.rate'

# Throughput analysis
cat results.json | jq '.metrics.http_reqs.values.rate'
```

## 🔍 Troubleshooting

### Common Issues and Solutions

#### Authentication Problems
```bash
# Issue: 401/403 errors
# Solution: Update session credentials
export SESSION_ID=your_valid_session_id
k6 run -e SESSION_ID=your_valid_session_id tests/load/globalSourcing.js
```

#### File Loading Issues
```bash
# Issue: CSV files not found
# Solution: Check file paths in utils/data-loader.js
# Or provide absolute paths

# Issue: Upload files missing
# Solution: Ensure files exist in specified directories
ls -la /path/to/upload/files/
```

#### Performance Issues
```bash
# Issue: High response times
# Solution: Reduce load or check system resources
k6 run --vus 5 --duration 2m tests/load/globalSourcing.js

# Issue: Memory issues
# Solution: Reduce virtual users or use distributed testing
k6 run --vus 10 tests/load/globalSourcing.js
```

#### Network Issues
```bash
# Issue: Connection timeouts
# Solution: Increase timeout settings
k6 run --http-debug tests/load/globalSourcing.js

# Issue: DNS resolution
# Solution: Use IP addresses or check DNS
```

### Debug Techniques

#### Single Iteration Testing
```bash
# Run once for debugging
k6 run --iterations 1 --vus 1 tests/load/globalSourcing.js

# Debug specific scenario
k6 run --iterations 1 -e K6_SCENARIO=userProfile tests/load/globalSourcing.js
```

#### HTTP Debugging
```bash
# See all HTTP traffic
k6 run --http-debug tests/load/globalSourcing.js

# Verbose logging
k6 run --verbose tests/load/globalSourcing.js
```

#### Custom Logging
```javascript
// Add to test scripts for debugging
console.log('Debug info:', response.status, response.body.substring(0, 100));
```

## 🚀 Advanced Usage

### Distributed Testing

#### Multiple Machines
```bash
# Machine 1
k6 run --vus 50 tests/load/globalSourcing.js

# Machine 2
k6 run --vus 50 tests/load/globalSourcing.js

# Combine results manually
```

#### Cloud Testing
```bash
# K6 Cloud (requires account)
k6 cloud tests/load/globalSourcing.js

# AWS/GCP instances
# Deploy K6 on multiple instances
```

### CI/CD Integration

#### GitHub Actions
```yaml
# .github/workflows/performance.yml
name: Performance Tests
on: [push]
jobs:
  performance:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Run K6 tests
        run: |
          docker run --rm -v $PWD:/app grafana/k6:latest run /app/tests/smoke/basic-validation.js
```

#### Jenkins Pipeline
```groovy
pipeline {
    agent any
    stages {
        stage('Performance Test') {
            steps {
                sh 'k6 run tests/load/globalSourcing.js'
            }
        }
    }
}
```

### Custom Metrics and Thresholds

#### Custom Metrics
```javascript
// In test files
import { Counter, Rate, Trend } from 'k6/metrics';

const customCounter = new Counter('custom_errors');
const customRate = new Rate('custom_success_rate');
const customTrend = new Trend('custom_response_time');
```

#### Dynamic Thresholds
```bash
# Environment-based thresholds
k6 run --threshold http_req_duration=p(95)<${RESPONSE_TIME_95} tests/load/globalSourcing.js
```

## 📚 Best Practices

### Test Planning
1. **Start Small**: Begin with smoke tests
2. **Baseline First**: Establish normal performance
3. **Gradual Increase**: Slowly increase load
4. **Monitor Resources**: Watch system metrics
5. **Document Results**: Keep performance history

### Execution Strategy
1. **Environment Consistency**: Use same test environment
2. **Data Isolation**: Use separate test data
3. **Timing Considerations**: Avoid peak business hours
4. **Resource Monitoring**: Monitor all system components
5. **Result Validation**: Verify test results make sense

### Maintenance
1. **Regular Updates**: Keep tests current with application changes
2. **Data Refresh**: Update test data periodically
3. **Threshold Review**: Adjust performance expectations
4. **Documentation**: Keep guides updated
5. **Tool Updates**: Keep K6 and dependencies current

This comprehensive guide should help you effectively run and manage your K6 performance tests across various scenarios and environments.

---

**Framework Version**: 1.0  
**Documentation**: [Complete Docs](docs/README.md)  
**Maintained By**: Innodata QA Team