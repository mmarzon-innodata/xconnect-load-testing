# Progressive Load Testing - Complete Guide

## 🎯 Overview

This project now includes comprehensive progressive load testing capabilities for both **local** and **cloud** execution:

- **Local Testing**: Unlimited VUs, full control, no costs
- **Cloud Testing**: Managed infrastructure, detailed analytics, team collaboration

## 📊 Available Test Phases

| Phase | VUs | Multiplier | Duration | Purpose |
|-------|-----|------------|----------|---------|
| 1 | 100 | 1x | 9 min | Baseline |
| 2 | 250 | 2.5x | 10 min | Moderate Load |
| 3 | 500 | 5x | 10 min | High Load |
| 4 | 750 | 7.5x | 12 min | Stress Testing |
| 5 | 1000 | 10x | 16 min | Maximum Load |

## 🚀 Quick Start Commands

### Individual Phase Testing
```bash
# Run single phases locally (with HTML reports)
k6 run tests/local/progressive-100vu.js    # Phase 1: 100 VUs
k6 run tests/local/progressive-250vu.js    # Phase 2: 250 VUs
k6 run tests/local/progressive-500vu.js    # Phase 3: 500 VUs
k6 run tests/local/progressive-750vu.js    # Phase 4: 750 VUs
k6 run tests/local/progressive-1000vu.js   # Phase 5: 1000 VUs
```

### Automated Test Suites

#### Local Testing (Unlimited VUs)
```bash
# Full progressive suite (~75 minutes)
./scripts/run-progressive-local-tests.sh

# All phases individually (each with HTML report)
./scripts/run-all-progressive-phases.sh

# Quick testing (~12 minutes)
./scripts/run-quick-progressive.sh

# Single phase
./scripts/run-single-local-phase.sh 3    # Run phase 3 (500 VUs)
```

#### Cloud Testing (K6 Cloud)
```bash
# Full cloud progressive suite
./scripts/run-progressive-cloud-tests.sh

# Single cloud phase
./scripts/run-single-cloud-phase.sh 2    # Run phase 2 (250 VUs)
```

### Windows Commands
```cmd
# Local testing
scripts\run-progressive-local-tests.bat
scripts\run-all-progressive-phases.bat
scripts\run-quick-progressive.bat
scripts\run-single-local-phase.bat 1

# Cloud testing
scripts\run-progressive-cloud-tests.bat
```

## 📈 What You Get

### HTML Reports
Each test generates a comprehensive HTML report:
- **Visual charts** and performance graphs
- **Response time distribution** analysis
- **Error rate** breakdown
- **Throughput** metrics
- **Timeline** visualization

### Report Files Generated
```
# Individual phase reports
summary_phase1_100vu_TIMESTAMP.html
summary_phase2_250vu_TIMESTAMP.html
summary_phase3_500vu_TIMESTAMP.html
summary_phase4_750vu_TIMESTAMP.html
summary_phase5_1000vu_TIMESTAMP.html

# Detailed data
reports/progressive-local/phase*_TIMESTAMP.json
reports/progressive-local/phase*_TIMESTAMP.csv
```

### Real Requests & Data
✅ **HTTP Requests**: Real requests to your server  
✅ **Test Data**: Uses your CSV data 
✅ **File Uploads**: Photo and document upload testing  
✅ **Session Management**: Proper cookie and session handling  
✅ **Error Handling**: Comprehensive error detection and reporting  

## 🔧 Customization

### Quick Load Adjustments
```bash
# Run with custom VU counts
k6 run --vus 150 tests/local/progressive-100vu.js

# Custom duration
k6 run --stage 1m:300,3m:300,1m:0 tests/local/progressive-250vu.js

# Custom thresholds
k6 run --threshold http_req_duration=p(95)<3000 tests/local/progressive-500vu.js
```

### Environment Variables
```bash
# Custom user credentials
export USER_ID=1234
export FREELANCER_ID=5678
export SESSION_ID=your_session_id

# Run with custom environment
k6 run -e USER_ID=9999 tests/local/progressive-100vu.js
```

## 📊 Performance Analysis

### Compare Results Across Phases
```bash
# Quick comparison (if jq is installed)
for file in summary_phase*_*.html; do
    echo "Report: $file"
    # Open in browser for visual comparison
done

# Extract metrics from JSON files
for file in reports/progressive-local/phase*_*.json; do
    echo "Phase: $file"
    echo "95th percentile: $(cat $file | jq '.metrics.http_req_duration.values."p(95)"')"
    echo "Error rate: $(cat $file | jq '.metrics.http_req_failed.values.rate')"
    echo "---"
done
```

### Performance Benchmarks
- **✅ Excellent**: Error rate < 5%, P95 < 3s
- **⚠️ Good**: Error rate < 10%, P95 < 5s  
- **❌ Needs Attention**: Error rate > 20%, P95 > 10s

## 🎯 Test Strategy

### Recommended Testing Order
1. **Data Validation**: `k6 run tests/smoke/data-validation.js`
2. **Single Phase**: `k6 run tests/local/progressive-100vu.js`
3. **Quick Progressive**: `./scripts/run-quick-progressive.sh`
4. **Full Progressive**: `./scripts/run-progressive-local-tests.sh`
5. **Cloud Testing**: `./scripts/run-progressive-cloud-tests.sh`

### Development Workflow
```bash
# 1. Validate setup
./scripts/validate-test-data.sh

# 2. Quick test
k6 run tests/local/progressive-100vu.js

# 3. Full progressive when ready
./scripts/run-all-progressive-phases.sh
```

## 🚨 Troubleshooting

### Common Issues
```bash
# Reports directory error
mkdir -p reports/progressive-local

# Memory issues with high VUs
k6 run --vus 250 tests/local/progressive-500vu.js  # Reduce VUs

# Network timeouts
k6 run --http-timeout 60s tests/local/progressive-1000vu.js
```

### Debug Mode
```bash
# Single iteration for debugging
k6 run --iterations 1 --vus 1 tests/local/progressive-100vu.js

# Verbose output
k6 run --verbose tests/local/progressive-250vu.js

# HTTP debug
k6 run --http-debug tests/local/progressive-100vu.js
```

## 🎉 Success!

You now have complete progressive load testing capabilities:

- ✅ **5 Progressive Phases** (100 → 250 → 500 → 750 → 1000 VUs)
- ✅ **HTML Reports** for each phase
- ✅ **Local & Cloud** execution options
- ✅ **Automated Scripts** for easy execution
- ✅ **Real HTTP Requests** with your test data
- ✅ **Comprehensive Analysis** tools

**Start with**: `k6 run tests/local/progressive-100vu.js` and work your way up! 🚀

---

**Framework Version**: 1.0  
**Documentation**: [Complete Docs](docs/README.md)  
**Maintained By**: Innodata QA Team