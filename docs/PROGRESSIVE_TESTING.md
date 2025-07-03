# Progressive Load Testing Guide

This guide covers how to run progressive load tests that ramp from 250 → 500 → 750 → 1000 VUs with detailed stage reporting.

## 🎯 Overview

Progressive load testing helps you:
- **Find breaking points** at each load level
- **Compare performance** across different VU counts
- **Identify bottlenecks** before they become critical
- **Plan capacity** based on real performance data

## 📊 Test Configurations

### 1. Progressive Ramp Test (`tests/progressive/ramp-to-1000.js`)

**Single continuous test** that ramps through all stages:

```
Stage 1: 0 → 250 VUs (3min) → Hold 250 VUs (5min)
Stage 2: 250 → 500 VUs (2min) → Hold 500 VUs (5min)  
Stage 3: 500 → 750 VUs (2min) → Hold 750 VUs (5min)
Stage 4: 750 → 1000 VUs (2min) → Hold 1000 VUs (10min)
Ramp Down: 1000 → 0 VUs (3min)

Total Duration: ~37 minutes
```

### 2. Stage Comparison Test (`tests/progressive/stage-comparison.js`)

**Individual tests** for each VU level running sequentially:

```
Test 1: 250 VUs (8 minutes)
Test 2: 500 VUs (8 minutes) 
Test 3: 750 VUs (8 minutes)
Test 4: 1000 VUs (8 minutes)

Total Duration: ~32 minutes
```

## 🚀 Running Progressive Tests

### Method 1: Automated Scripts

#### Linux/macOS:
```bash
# Make script executable
chmod +x scripts/run-progressive-tests.sh

# Run all progressive tests
./scripts/run-progressive-tests.sh
```

#### Windows:
```cmd
# Run all progressive tests
scripts\run-progressive-tests.bat
```

### Method 2: Manual Execution

#### Progressive Ramp Test:
```bash
# Single test ramping through all stages
k6 run tests/progressive/ramp-to-1000.js

# With detailed output
k6 run --out json=results.json --out csv=results.csv tests/progressive/ramp-to-1000.js
```

#### Stage Comparison Test:
```bash
# Individual stage tests for comparison
k6 run tests/progressive/stage-comparison.js

# With custom thresholds
k6 run --threshold http_req_duration=p(95)<5000 tests/progressive/stage-comparison.js
```

### Method 3: Custom VU Progression

#### Custom Stages:
```bash
# Custom progression: 100 → 300 → 600 → 900 VUs
k6 run --stage 2m:100,3m:100,2m:300,3m:300,2m:600,3m:600,2m:900,5m:900,2m:0 tests/load/globalSourcing.js

# Quick progression for testing: 50 → 100 → 150 → 200 VUs
k6 run --stage 1m:50,2m:50,1m:100,2m:100,1m:150,2m:150,1m:200,2m:200,1m:0 tests/load/globalSourcing.js
```

## 📈 Understanding Reports

### Stage Breakdown Report

Each test generates detailed reports showing:

```
╔══════════════════════════════════════════════════════════════╗
║                    PROGRESSIVE LOAD TEST SUMMARY             ║
╠══════════════════════════════════════════════════════════════╣
║ Stage Breakdown:                                             ║
║   Stage 1 (250 VUs):     1,250 requests                     ║
║   Stage 2 (500 VUs):     2,100 requests                     ║
║   Stage 3 (750 VUs):     2,850 requests                     ║
║   Stage 4 (1000 VUs):    4,200 requests                     ║
║                                                              ║
║ Overall Performance:                                         ║
║   Total Requests:       10,400                              ║
║   Request Rate:          4.85 req/s                         ║
║   Avg Response Time:   1,234.56 ms                          ║
║   95th Percentile:     3,456.78 ms                          ║
║   99th Percentile:     5,678.90 ms                          ║
║   Error Rate:             2.34%                             ║
╚══════════════════════════════════════════════════════════════╝
```

### Performance Analysis

#### ✅ **Excellent Performance**
- Error rate < 5%
- 95th percentile < 2 seconds
- Consistent throughput across stages

#### ⚠️ **Good Performance**  
- Error rate < 10%
- 95th percentile < 5 seconds
- Minor degradation at higher loads

#### ❌ **Poor Performance**
- Error rate > 20%
- 95th percentile > 10 seconds
- Significant degradation or failures

## 📊 Report Files Generated

### HTML Reports
- **Location**: `reports/progressive/*.html`
- **Content**: Visual charts, stage breakdown, performance metrics
- **Use**: Executive summaries, visual analysis

### JSON Reports  
- **Location**: `reports/progressive/*.json`
- **Content**: Raw metrics data, detailed timings
- **Use**: Detailed analysis, data processing

### CSV Reports
- **Location**: `reports/progressive/*.csv`  
- **Content**: Time-series data, request details
- **Use**: Spreadsheet analysis, trending

### Summary Reports
- **Location**: `reports/progressive/test_summary_*.md`
- **Content**: Test configuration, next steps
- **Use**: Documentation, planning

## 🔍 Analyzing Results

### Key Metrics to Monitor

#### Response Time Trends
```bash
# Extract 95th percentile by stage
cat results.json | jq '.metrics.http_req_duration.values."p(95)"'

# Compare error rates across stages  
cat results.json | jq '.metrics.http_req_failed.values.rate'
```

#### Throughput Analysis
```bash
# Requests per second
cat results.json | jq '.metrics.http_reqs.values.rate'

# Total requests by stage
cat results.json | jq '.metrics.stage_250_requests.values.count'
```

### Performance Indicators

#### 🟢 **System Handling Load Well**
- Linear response time increase
- Error rate stays below 5%
- Throughput scales with VUs

#### 🟡 **System Under Stress**
- Exponential response time increase  
- Error rate 5-15%
- Throughput plateaus

#### 🔴 **System Breaking Point**
- Response times > 10 seconds
- Error rate > 15%
- Throughput decreases

## ⚙️ Customization Options

### Modify VU Progression

Edit `tests/progressive/ramp-to-1000.js`:

```javascript
// Custom progression: 200 → 400 → 600 → 800 VUs
stages: [
    { duration: '3m', target: 200 },   // Stage 1
    { duration: '5m', target: 200 },
    { duration: '2m', target: 400 },   // Stage 2  
    { duration: '5m', target: 400 },
    { duration: '2m', target: 600 },   // Stage 3
    { duration: '5m', target: 600 },
    { duration: '2m', target: 800 },   // Stage 4
    { duration: '10m', target: 800 },
    { duration: '3m', target: 0 },     // Ramp down
]
```

### Adjust Thresholds

```javascript
// Stricter thresholds for production
thresholds: {
    http_req_duration: ['p(95)<3000'],  // 95% under 3s
    http_req_failed: ['rate<0.05'],     // <5% failure rate
}

// Relaxed thresholds for stress testing
thresholds: {
    http_req_duration: ['p(95)<15000'], // 95% under 15s
    http_req_failed: ['rate<0.3'],      // <30% failure rate
}
```

### Custom Scenarios per Stage

```javascript
// Different test mix per stage
switch(stage) {
    case 1: // 250 VUs - Profile heavy
        profileScenarios();
        break;
    case 2: // 500 VUs - Mixed load
        mixedScenarios(); 
        break;
    case 3: // 750 VUs - Search heavy
        searchScenarios();
        break;
    case 4: // 1000 VUs - Maximum stress
        stressScenarios();
        break;
}
```

## 🎯 Best Practices

### Test Planning
1. **Start Small**: Begin with lower VU counts (50-100)
2. **Gradual Increase**: Use reasonable increments (2x max)
3. **Hold Steady**: Allow time at each level for stabilization
4. **Monitor Resources**: Watch system metrics during tests

### Execution Strategy
1. **Baseline First**: Run smoke tests before progressive tests
2. **Clean Environment**: Ensure consistent test conditions
3. **Resource Monitoring**: Monitor CPU, memory, database
4. **Data Cleanup**: Clean test data between runs

### Analysis Approach
1. **Compare Stages**: Look for performance degradation points
2. **Identify Bottlenecks**: Find limiting factors at each stage
3. **Trend Analysis**: Monitor how metrics change with load
4. **Capacity Planning**: Use results for infrastructure planning

## 🚨 Troubleshooting

### Common Issues

#### High Error Rates
```bash
# Check for specific error patterns
cat results.json | jq '.metrics.http_req_failed'

# Review response status codes
grep "status.*[45][0-9][0-9]" results.csv
```

#### Memory Issues
```bash
# Reduce VU count if system runs out of memory
k6 run --stage 2m:100,3m:100,2m:200,3m:200 tests/progressive/ramp-to-1000.js
```

#### Timeout Issues
```bash
# Increase timeouts for high load
k6 run --http-timeout 60s tests/progressive/ramp-to-1000.js
```

This progressive testing approach gives you comprehensive insights into your system's performance characteristics at different load levels, helping you make informed decisions about capacity planning and performance optimization.

---

**Framework Version**: 1.0  
**Documentation**: [Complete Docs](docs/README.md)  
**Maintained By**: Innodata QA Team