# 100 VU Load Testing Guide

This guide covers running a simple 100 Virtual User (VU) load test with HTML and JSON reporting.

## 🎯 Overview

The 100 VU test is designed for:
- **Baseline performance measurement** under moderate load
- **Quick performance validation** without overwhelming the system
- **Regular performance monitoring** as part of CI/CD pipeline
- **Initial capacity assessment** before scaling to higher loads

## 📊 Test Configuration

### Load Pattern
```
Ramp-up:    0 → 100 VUs (2 minutes)
Steady:     100 VUs (5 minutes)
Ramp-down:  100 → 0 VUs (2 minutes)
Total:      9 minutes
```

### Scenario Mix
- **40%** - User Profile Operations (userProfileLanding)
- **30%** - Job Search Operations (searchJobs)
- **20%** - Find Work Dashboard (findWorkLanding)
- **10%** - Profile Updates (updatePositionTitle)

### Performance Thresholds
- **95th Percentile**: < 5 seconds
- **Error Rate**: < 10%
- **Failed Assertions**: < 20

## 🚀 Running the Test

### Method 1: Automated Script (Recommended)

#### Linux/macOS:
```bash
# Make script executable
chmod +x scripts/run-100vu-test.sh

# Run the test
./scripts/run-100vu-test.sh
```

#### Windows:
```cmd
# Run the test
scripts\run-100vu-test.bat
```

### Method 2: Direct K6 Command

#### Basic Execution:
```bash
# Run with automatic HTML report
k6 run tests/load/100vu-test.js

# Run with JSON output
k6 run --out json=results.json tests/load/100vu-test.js

# Run with both HTML and JSON
k6 run --out json=reports/100vu_results.json tests/load/100vu-test.js
```

#### Custom Options:
```bash
# Run with custom environment variables
k6 run -e USER_ID=1234 -e SESSION_ID=your_session tests/load/100vu-test.js

# Run with modified thresholds
k6 run --threshold http_req_duration=p(95)<3000 tests/load/100vu-test.js

# Run with verbose output
k6 run --verbose tests/load/100vu-test.js

# Run with HTTP debug (for troubleshooting)
k6 run --http-debug tests/load/100vu-test.js
```

### Method 3: Custom VU Count

```bash
# Run with 50 VUs instead of 100
k6 run --vus 50 --duration 5m tests/load/100vu-test.js

# Run with custom stages
k6 run --stage 1m:50,3m:50,1m:0 tests/load/100vu-test.js

# Run with 150 VUs for higher load
k6 run --stage 2m:150,5m:150,2m:0 tests/load/100vu-test.js
```

## 📈 Understanding Reports

### HTML Report
**Location**: `reports/summary_YYYYMMDD_HHMMSS.html`

**Contains**:
- Visual charts and graphs
- Request timeline
- Response time distribution
- Error rate analysis
- Throughput metrics

**Best for**: Executive summaries, visual analysis, sharing results

### JSON Report
**Location**: `reports/100vu_test_YYYYMMDD_HHMMSS.json`

**Contains**:
- Raw performance metrics
- Detailed timing data
- Request/response details
- Custom metrics
- Threshold results

**Best for**: Detailed analysis, data processing, automation

### Console Output
**Real-time metrics** displayed during test execution:
```
     ✓ Status is 200
     ✓ Response contains 'UserProfile'

     checks.........................: 98.45% ✓ 1969    ✗ 31
     data_received..................: 15 MB  28 kB/s
     data_sent......................: 1.2 MB 2.2 kB/s
     http_req_blocked...............: avg=1.2ms    min=0s     med=0s     max=45ms   p(90)=0s     p(95)=0s
     http_req_connecting............: avg=0.4ms    min=0s     med=0s     max=12ms   p(90)=0s     p(95)=0s
     http_req_duration..............: avg=1.8s     min=245ms  med=1.2s   max=8.9s   p(90)=3.2s   p(95)=4.8s
     http_req_failed................: 1.55%  ✓ 31      ✗ 1969
     http_req_receiving.............: avg=12ms     min=0s     med=8ms    max=89ms   p(90)=25ms   p(95)=35ms
     http_req_sending...............: avg=0.8ms    min=0s     med=0s     max=8ms    p(90)=2ms    p(95)=3ms
     http_req_waiting...............: avg=1.79s    min=240ms  med=1.19s  max=8.85s  p(90)=3.18s  p(95)=4.75s
     http_reqs......................: 2000   3.7/s
     iteration_duration.............: avg=2.1s     min=1.2s   med=1.8s   max=9.2s   p(90)=3.8s   p(95)=5.2s
     iterations.....................: 2000   3.7/s
     vus............................: 100    min=0     max=100
     vus_max........................: 100    min=100   max=100
```

## 🔍 Analyzing Results

### Key Metrics to Monitor

#### Response Time Analysis
```bash
# Extract response time metrics from JSON
cat reports/100vu_test_*.json | jq '.metrics.http_req_duration.values'

# Get specific percentiles
cat reports/100vu_test_*.json | jq '.metrics.http_req_duration.values."p(95)"'
cat reports/100vu_test_*.json | jq '.metrics.http_req_duration.values."p(99)"'
```

#### Error Rate Analysis
```bash
# Get error rate
cat reports/100vu_test_*.json | jq '.metrics.http_req_failed.values.rate'

# Get total failed requests
cat reports/100vu_test_*.json | jq '.metrics.http_req_failed.values.fails'
```

#### Throughput Analysis
```bash
# Requests per second
cat reports/100vu_test_*.json | jq '.metrics.http_reqs.values.rate'

# Total requests
cat reports/100vu_test_*.json | jq '.metrics.http_reqs.values.count'
```

### Performance Benchmarks

#### ✅ **Excellent Performance**
- 95th percentile < 2 seconds
- Error rate < 2%
- Consistent throughput throughout test

#### ⚠️ **Good Performance**
- 95th percentile < 5 seconds
- Error rate < 5%
- Minor performance degradation during peak

#### ❌ **Poor Performance**
- 95th percentile > 5 seconds
- Error rate > 10%
- Significant performance issues

### Trend Analysis

#### Compare Multiple Runs
```bash
# Compare response times across runs
for file in reports/100vu_test_*.json; do
    echo "File: $file"
    echo "95th percentile: $(cat $file | jq '.metrics.http_req_duration.values."p(95)"')"
    echo "Error rate: $(cat $file | jq '.metrics.http_req_failed.values.rate')"
    echo "---"
done
```

## ⚙️ Customization

### Modify Load Pattern

Edit `tests/load/100vu-test.js`:

```javascript
// Longer steady state
stages: [
    { duration: '3m', target: 100 },   // Slower ramp-up
    { duration: '10m', target: 100 },  // Longer steady state
    { duration: '2m', target: 0 },     // Ramp down
]

// Different VU count
stages: [
    { duration: '2m', target: 75 },    // 75 VUs instead of 100
    { duration: '5m', target: 75 },
    { duration: '2m', target: 0 },
]
```

### Adjust Scenario Mix

```javascript
// More profile-focused load
if (rand < 0.6) {          // 60% profile operations
    userProfileLanding(baseUrl, cookies);
} else if (rand < 0.8) {   // 20% search operations
    searchJobs(baseUrl, cookies);
} else {                   // 20% other operations
    findWorkLanding(baseUrl, cookies);
}
```

### Custom Thresholds

```javascript
thresholds: {
    // Stricter thresholds
    http_req_duration: ['p(95)<3000'],  // 95% under 3s
    http_req_failed: ['rate<0.05'],     // <5% failure rate
    
    // Additional thresholds
    http_req_duration: ['p(99)<8000'],  // 99% under 8s
    http_reqs: ['rate>10'],             // >10 requests/second
}
```

## 🚨 Troubleshooting

### Common Issues

#### High Response Times
```bash
# Check for slow endpoints
grep -i "duration.*[5-9][0-9][0-9][0-9]" reports/100vu_test_*.json

# Reduce load if system is overwhelmed
k6 run --vus 50 tests/load/100vu-test.js
```

#### High Error Rates
```bash
# Check error patterns
cat reports/100vu_test_*.json | jq '.metrics.http_req_failed'

# Run with HTTP debug to see actual errors
k6 run --http-debug tests/load/100vu-test.js
```

#### Authentication Issues
```bash
# Update session ID
k6 run -e SESSION_ID=new_session_id tests/load/100vu-test.js

# Check session validity
k6 run --iterations 1 --vus 1 tests/load/100vu-test.js
```

### Debug Mode

```bash
# Single iteration for debugging
k6 run --iterations 1 --vus 1 tests/load/100vu-test.js

# Verbose output
k6 run --verbose tests/load/100vu-test.js

# HTTP request/response details
k6 run --http-debug tests/load/100vu-test.js
```

## 📋 Best Practices

### Before Running
1. **Verify environment** - Ensure test environment is ready
2. **Check credentials** - Validate session ID and user credentials
3. **Baseline test** - Run smoke test first
4. **Resource monitoring** - Set up system monitoring

### During Execution
1. **Monitor system resources** - CPU, memory, database
2. **Watch for errors** - Check console output for issues
3. **Network monitoring** - Ensure stable network connection
4. **Don't interrupt** - Let test complete for accurate results

### After Completion
1. **Review reports** - Analyze both HTML and JSON outputs
2. **Compare baselines** - Track performance over time
3. **Document results** - Save reports with context
4. **Plan next steps** - Determine if higher load testing is needed

## 🎯 Integration

### CI/CD Pipeline
```yaml
# GitHub Actions example
- name: Run 100 VU Performance Test
  run: |
    ./scripts/run-100vu-test.sh
    
- name: Upload Reports
  uses: actions/upload-artifact@v2
  with:
    name: performance-reports
    path: reports/
```

### Automated Monitoring
```bash
# Cron job for regular testing (daily at 2 AM)
0 2 * * * cd /path/to/k6-tests && ./scripts/run-100vu-test.sh
```

This 100 VU test provides a perfect balance between meaningful load testing and system stability, making it ideal for regular performance validation and monitoring.

---

**Framework Version**: 1.0  
**Documentation**: [Complete Docs](docs/README.md)  
**Maintained By**: Innodata QA Team