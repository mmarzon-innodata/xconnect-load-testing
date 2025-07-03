# Local Progressive Load Testing Guide

This guide covers running progressive load tests locally from 100 → 250 → 500 → 750 → 1000 VUs with unlimited capacity and comprehensive scenario coverage.

## 🎯 Overview

Local progressive testing provides:
- **Unlimited VUs** - Only limited by your machine resources
- **Full Control** - Complete control over test execution
- **No Costs** - Free testing without cloud limitations
- **Detailed Reports** - HTML, JSON, and CSV outputs
- **Real-time Monitoring** - Console output during execution
- **Comprehensive Scenarios** - All profile and job scenarios included

## 📊 Test Configuration

### Progressive Load Pattern
```
Phase 1: 100 VUs  (Baseline - 9 minutes)
Phase 2: 250 VUs  (2.5x - 10 minutes)  
Phase 3: 500 VUs  (5x - 10 minutes)
Phase 4: 750 VUs  (7.5x - 12 minutes)
Phase 5: 1000 VUs (10x - 16 minutes)
Total: ~75 minutes (including wait times)
```

### Comprehensive Scenario Coverage

#### Profile Scenarios (All Included)
- ✅ **userProfileLanding** - Core profile page access
- ✅ **updatePositionTitle** - Profile updates
- ✅ **uploadPhoto** - Photo upload functionality
- ✅ **seePublicView** - Public profile viewing
- ✅ **updateProfileOverview** - Profile overview updates
- ✅ **manageLanguage** - Language management
- ✅ **updateWorkPreference** - Work preference updates
- ✅ **addEducation** - Education management
- ✅ **updateBankInfo** - Bank information updates
- ✅ **addDocuments** - Document upload and management
- ✅ **saveToICAP** - ICAP system integration

#### Job Scenarios (All Included)
- ✅ **findWorkLanding** - Job dashboard with AJAX calls
- ✅ **searchJobs** - Job search functionality
- ✅ **getJobInfo** - Job information retrieval
- ✅ **applyJob** - Job application submission
- ✅ **saveJob** - Job saving functionality

### Scenario Distribution by Phase

#### Phase 1 (100 VUs) - Balanced Load
- **Profile Scenarios**: 60% (comprehensive coverage)
- **Job Scenarios**: 40% (moderate job activity)

#### Phase 2 (250 VUs) - Moderate Load
- **Profile Scenarios**: 55% (slightly reduced)
- **Job Scenarios**: 45% (increased job activity)

#### Phase 3 (500 VUs) - Job-Heavy Load
- **Profile Scenarios**: 45% (reduced for performance)
- **Job Scenarios**: 55% (job search focused)

#### Phase 4 (750 VUs) - Search-Heavy Stress
- **Profile Scenarios**: 35% (minimal profile operations)
- **Job Scenarios**: 65% (heavy job search load)

#### Phase 5 (1000 VUs) - Maximum Stress
- **Profile Scenarios**: 30% (essential operations only)
- **Job Scenarios**: 70% (maximum job search stress)

### System Requirements
- **RAM**: 8GB+ recommended for 1000 VUs
- **CPU**: Multi-core processor recommended
- **Network**: Stable internet connection
- **Disk**: 1GB+ free space for reports

## 🚀 Running Progressive Tests

### Method 1: Automated Full Suite

#### Linux/macOS:
```bash
# Make script executable
chmod +x scripts/run-progressive-local-tests.sh

# Run all phases automatically
./scripts/run-progressive-local-tests.sh
```

#### Windows:
```cmd
# Run all phases automatically
scripts\run-progressive-local-tests.bat
```

### Method 2: Individual Phases

#### Linux/macOS:
```bash
# Run specific phase (1-5)
./scripts/run-single-local-phase.sh 1    # 100 VUs
./scripts/run-single-local-phase.sh 2    # 250 VUs
./scripts/run-single-local-phase.sh 3    # 500 VUs
./scripts/run-single-local-phase.sh 4    # 750 VUs
./scripts/run-single-local-phase.sh 5    # 1000 VUs
```

#### Windows:
```cmd
# Run individual phases manually
k6 run tests/local/progressive-100vu.js
k6 run tests/local/progressive-250vu.js
k6 run tests/local/progressive-500vu.js
k6 run tests/local/progressive-750vu.js
k6 run tests/local/progressive-1000vu.js
```

### Method 3: All Phases with Individual Reports

#### Linux/macOS:
```bash
# Run all phases individually (each with HTML report)
./scripts/run-all-progressive-phases.sh
```

#### Windows:
```cmd
# Run all phases individually (each with HTML report)
scripts\run-all-progressive-phases.bat
```

### Method 4: Quick Testing

#### Linux/macOS:
```bash
# Quick testing with shorter durations
./scripts/run-quick-progressive.sh
```

#### Windows:
```cmd
# Quick testing with shorter durations
scripts\run-quick-progressive.bat
```

### Method 5: Custom Execution

#### With Custom Output:
```bash
# Run with specific output formats
k6 run --out json=my_results.json --out csv=my_results.csv tests/local/progressive-500vu.js

# Run with InfluxDB output (if setup)
k6 run --out influxdb=http://localhost:8086/k6 tests/local/progressive-1000vu.js

# Run with custom thresholds
k6 run --threshold http_req_duration=p(95)<3000 tests/local/progressive-250vu.js
```

#### Debug Mode:
```bash
# Single iteration for debugging
k6 run --iterations 1 --vus 1 tests/local/progressive-100vu.js

# Verbose output
k6 run --verbose tests/local/progressive-500vu.js

# HTTP debug
k6 run --http-debug tests/local/progressive-100vu.js
```

## 📈 Understanding Reports

### Generated Files

For each phase, you'll get:
```
reports/progressive-local/
├── phase1_100vu_YYYYMMDD_HHMMSS.json     # Detailed metrics
├── phase1_100vu_YYYYMMDD_HHMMSS.csv      # Time-series data
├── phase2_250vu_YYYYMMDD_HHMMSS.json     # Detailed metrics
├── phase2_250vu_YYYYMMDD_HHMMSS.csv      # Time-series data
├── ...
├── phase5_1000vu_YYYYMMDD_HHMMSS.json    # Detailed metrics
├── phase5_1000vu_YYYYMMDD_HHMMSS.csv     # Time-series data
├── progressive_summary_YYYYMMDD_HHMMSS.md # Test summary
└── summary_YYYYMMDD_HHMMSS.html          # Visual reports
```

### HTML Reports (Individual Phases)
```
summary_phase1_100vu_YYYYMMDD_HHMMSS.html
summary_phase2_250vu_YYYYMMDD_HHMMSS.html
summary_phase3_500vu_YYYYMMDD_HHMMSS.html
summary_phase4_750vu_YYYYMMDD_HHMMSS.html
summary_phase5_1000vu_YYYYMMDD_HHMMSS.html
```

### Performance Analysis

#### Extract Key Metrics:
```bash
# Compare response times across phases
for file in reports/progressive-local/phase*_TIMESTAMP.json; do
    echo "File: $file"
    echo "95th percentile: $(cat $file | jq '.metrics.http_req_duration.values."p(95)"')"
    echo "Error rate: $(cat $file | jq '.metrics.http_req_failed.values.rate')"
    echo "Total requests: $(cat $file | jq '.metrics.http_reqs.values.count')"
    echo "---"
done
```

#### Generate Comparison CSV:
```bash
# Create comparison spreadsheet
echo "Phase,VUs,P95_ResponseTime,ErrorRate,TotalRequests" > phase_comparison.csv
for i in {1..5}; do
    file="reports/progressive-local/phase${i}_*_TIMESTAMP.json"
    if [ -f $file ]; then
        p95=$(cat $file | jq -r '.metrics.http_req_duration.values."p(95)"')
        error=$(cat $file | jq -r '.metrics.http_req_failed.values.rate')
        requests=$(cat $file | jq -r '.metrics.http_reqs.values.count')
        vus=$(echo "100 250 500 750 1000" | cut -d' ' -f$i)
        echo "$i,$vus,$p95,$error,$requests" >> phase_comparison.csv
    fi
done
```

### Performance Benchmarks

#### ✅ **Excellent Performance**
- Error rate < 5%
- 95th percentile < 3 seconds
- Linear scaling with VU increase
- All scenarios executing successfully

#### ⚠️ **Good Performance**
- Error rate < 10%
- 95th percentile < 5 seconds
- Manageable degradation
- Most scenarios executing successfully

#### ❌ **Needs Attention**
- Error rate > 20%
- 95th percentile > 10 seconds
- Significant performance drops
- Scenario failures

## ⚙️ Customization

### Modify Load Patterns

Edit individual test files in `tests/local/`:

```javascript
// Example: Longer steady state for 500 VUs
export const options = {
    stages: [
        { duration: '5m', target: 500 },   // Slower ramp
        { duration: '10m', target: 500 },  // Longer steady
        { duration: '3m', target: 0 },     // Slower ramp down
    ],
    // ... rest of config
};
```

### Adjust Scenario Distribution

```javascript
// Example: More profile-focused load for Phase 1
if (rand < 0.70) {
    // 70% profile scenarios instead of 60%
    // Profile scenario selection...
} else {
    // 30% job scenarios instead of 40%
    // Job scenario selection...
}
```

### Adjust Thresholds

```javascript
// Stricter thresholds for production
thresholds: {
    http_req_duration: ['p(95)<2000'],  // 95% under 2s
    http_req_failed: ['rate<0.05'],     // <5% failure rate
}

// Relaxed thresholds for stress testing
thresholds: {
    http_req_duration: ['p(95)<20000'], // 95% under 20s
    http_req_failed: ['rate<0.5'],      // <50% failure rate
}
```

### Custom Scenario Mix

```javascript
// Different scenario distribution per phase
switch(phase) {
    case 1: // 100 VUs - Profile heavy
        profileHeavyScenarios();
        break;
    case 2: // 250 VUs - Mixed load
        mixedScenarios(); 
        break;
    case 3: // 500 VUs - Job heavy
        jobHeavyScenarios();
        break;
    case 4: // 750 VUs - Search heavy
        searchHeavyScenarios();
        break;
    case 5: // 1000 VUs - Maximum stress
        maxStressScenarios();
        break;
}
```

## 🔧 System Optimization

### Memory Optimization

```bash
# Monitor memory usage during tests
watch -n 5 'free -h && ps aux | grep k6'

# Reduce VUs if memory issues
k6 run --vus 500 tests/local/progressive-1000vu.js  # Run 500 instead of 1000
```

### CPU Optimization

```bash
# Monitor CPU usage
htop  # or top on macOS

# Limit CPU usage if needed
nice -n 10 k6 run tests/local/progressive-1000vu.js
```

### Network Optimization

```bash
# Monitor network usage
iftop  # or nettop on macOS

# Reduce connection reuse if network issues
k6 run --no-connection-reuse tests/local/progressive-500vu.js
```

## 🚨 Troubleshooting

### Common Issues

#### High Memory Usage
```bash
# Symptoms: System becomes slow, swap usage high
# Solution: Reduce VU count or add more RAM
k6 run --vus 250 tests/local/progressive-500vu.js  # Use 250 instead of 500
```

#### High Error Rates
```bash
# Symptoms: Many HTTP errors, timeouts
# Solution: Check system resources and network
k6 run --http-timeout 60s tests/local/progressive-250vu.js
```

#### System Overload
```bash
# Symptoms: System unresponsive, high CPU
# Solution: Reduce load or improve hardware
k6 run --stage 2m:100,3m:100,2m:0 tests/local/progressive-250vu.js
```

#### Scenario Failures
```bash
# Symptoms: Specific scenarios failing consistently
# Solution: Check data files and session credentials
k6 run --iterations 1 --vus 1 tests/local/progressive-100vu.js  # Debug mode
```

### Debug Techniques

#### Resource Monitoring
```bash
# Monitor system resources during test
# Terminal 1: Run test
k6 run tests/local/progressive-500vu.js

# Terminal 2: Monitor resources
watch -n 2 'echo "=== CPU ===" && top -bn1 | head -5 && echo "=== Memory ===" && free -h && echo "=== Network ===" && ss -tuln | wc -l'
```

#### Performance Profiling
```bash
# Profile K6 performance
k6 run --verbose tests/local/progressive-100vu.js 2>&1 | tee k6_profile.log

# Analyze log for bottlenecks
grep -i "error\|timeout\|fail" k6_profile.log
```

#### Scenario Testing
```bash
# Test individual scenarios
k6 run --iterations 1 --vus 1 -e K6_SCENARIO=userProfile tests/load/globalSourcing.js
k6 run --iterations 1 --vus 1 -e K6_SCENARIO=searchJobs tests/load/globalSourcing.js
```

## 📊 Integration with Monitoring

### Grafana Integration

```bash
# Setup local Grafana stack
./scripts/setup-grafana-stack.sh

# Run tests with InfluxDB output
k6 run --out influxdb=http://localhost:8086/k6 tests/local/progressive-1000vu.js

# View in Grafana: http://localhost:3000
```

### Custom Monitoring

```bash
# Export metrics to external systems
k6 run --out statsd tests/local/progressive-500vu.js
k6 run --out csv=metrics.csv tests/local/progressive-750vu.js
```

## 🎯 Best Practices

### Pre-Test Checklist
1. **System Resources**: Ensure adequate RAM and CPU
2. **Network Stability**: Verify stable internet connection
3. **Disk Space**: Ensure sufficient space for reports
4. **Background Processes**: Close unnecessary applications
5. **Test Environment**: Verify target system is ready
6. **Data Files**: Ensure CSV files and uploads are available

### During Testing
1. **Monitor Resources**: Watch system performance
2. **Network Stability**: Ensure connection remains stable
3. **Don't Interrupt**: Let tests complete for accurate results
4. **Log Issues**: Note any system warnings or errors
5. **Scenario Coverage**: Verify all scenarios are executing

### Post-Test Analysis
1. **Review All Reports**: Check HTML, JSON, and CSV outputs
2. **Compare Phases**: Analyze performance across VU levels
3. **Identify Bottlenecks**: Find performance degradation points
4. **Document Results**: Save findings for future reference
5. **Plan Next Steps**: Determine optimization strategies
6. **Scenario Analysis**: Review which scenarios performed best/worst

## 📈 Scenario Performance Analysis

### Profile Scenario Performance
- **userProfileLanding**: Baseline performance indicator
- **updatePositionTitle**: Simple update operations
- **uploadPhoto**: File upload performance
- **seePublicView**: Read-only operations
- **updateProfileOverview**: Text update operations
- **manageLanguage**: Complex CRUD operations
- **updateWorkPreference**: Form submission performance
- **addEducation**: Multi-step operations
- **updateBankInfo**: Sensitive data operations
- **addDocuments**: File upload with validation
- **saveToICAP**: External system integration

### Job Scenario Performance
- **findWorkLanding**: Complex dashboard with AJAX
- **searchJobs**: Search performance with pagination
- **getJobInfo**: JSON API performance
- **applyJob**: Application submission
- **saveJob**: Simple save operations

This comprehensive local progressive testing approach gives you complete control and unlimited capacity to thoroughly test your system's performance characteristics across all scenarios!

---

**Framework Version**: 1.0  
**Documentation**: [Complete Docs](docs/README.md)  
**Maintained By**: Innodata QA Team