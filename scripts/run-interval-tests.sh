#!/bin/bash

# Interval Tests Runner - Tests with 1-2 Minute User Intervals
echo "⏰ Running Tests with 1-2 Minute User Intervals"
echo "==============================================="
echo "🏠 Simulating realistic user behavior with thinking time!"
echo ""

# Create reports directory
mkdir -p reports/interval-tests

# Get timestamp for this test run
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
echo "📊 Test Run ID: $TIMESTAMP"
echo ""

# Test 1: Profile-Only with Intervals
echo "👤 Test 1: Profile-Only with 1-2 Minute Intervals"
echo "Duration: ~15-20 minutes (due to intervals)"
echo "Focus: Profile scenarios with realistic user thinking time"
echo ""

k6 run tests/local/profile-only-100vu-intervals.js \
  --out json=reports/interval-tests/profile_intervals_${TIMESTAMP}.json \
  --out csv=reports/interval-tests/profile_intervals_${TIMESTAMP}.csv

echo ""
echo "✅ Profile interval test completed!"
echo ""

# Wait between tests
echo "⏳ Waiting 3 minutes before next test..."
sleep 180

# Test 2: Job-Only with Intervals
echo "💼 Test 2: Job-Only with 1-2 Minute Intervals"
echo "Duration: ~15-20 minutes (due to intervals)"
echo "Focus: Job scenarios with realistic user thinking time"
echo ""

k6 run tests/local/job-only-100vu-intervals.js \
  --out json=reports/interval-tests/job_intervals_${TIMESTAMP}.json \
  --out csv=reports/interval-tests/job_intervals_${TIMESTAMP}.csv

echo ""
echo "✅ Job interval test completed!"
echo ""

# Wait between tests
echo "⏳ Waiting 3 minutes before final test..."
sleep 180

# Test 3: Mixed Scenarios with Intervals
echo "🔄 Test 3: Mixed Scenarios with 1-2 Minute Intervals"
echo "Duration: ~15-20 minutes (due to intervals)"
echo "Focus: All scenarios with realistic user thinking time"
echo ""

k6 run tests/local/progressive-100vu-with-intervals.js \
  --out json=reports/interval-tests/mixed_intervals_${TIMESTAMP}.json \
  --out csv=reports/interval-tests/mixed_intervals_${TIMESTAMP}.csv

echo ""
echo "✅ Mixed interval test completed!"
echo ""

# Generate comparison report
echo "📈 Generating Interval Tests Comparison Report..."

cat > reports/interval-tests/interval_tests_comparison_${TIMESTAMP}.md << EOF
# Interval Tests Comparison Report

## Test Run Information
- **Test Date**: $(date)
- **Test Run ID**: $TIMESTAMP
- **Environment**: Local execution with 1-2 minute user intervals
- **VUs per Test**: 100
- **Total Duration**: ~60 minutes (including intervals and wait times)

## Test Variations Executed

### Test 1: Profile-Only with Intervals
- **Duration**: ~15-20 minutes (extended due to 1-2 minute intervals)
- **Focus**: Profile scenarios with realistic user thinking time
- **Interval**: Random 60-120 seconds between operations
- **Use Case**: Realistic profile usage patterns
- **Reports**: 
  - JSON: profile_intervals_${TIMESTAMP}.json
  - CSV: profile_intervals_${TIMESTAMP}.csv
  - HTML: summary_profile_only_100vu_intervals_*.html

### Test 2: Job-Only with Intervals
- **Duration**: ~15-20 minutes (extended due to 1-2 minute intervals)
- **Focus**: Job scenarios with realistic user thinking time
- **Interval**: Random 60-120 seconds between operations
- **Use Case**: Realistic job browsing and application patterns
- **Reports**: 
  - JSON: job_intervals_${TIMESTAMP}.json
  - CSV: job_intervals_${TIMESTAMP}.csv
  - HTML: summary_job_only_100vu_intervals_*.html

### Test 3: Mixed Scenarios with Intervals
- **Duration**: ~15-20 minutes (extended due to 1-2 minute intervals)
- **Focus**: All scenarios with realistic user thinking time
- **Interval**: Random 60-120 seconds between operations
- **Use Case**: Complete realistic user behavior simulation
- **Reports**: 
  - JSON: mixed_intervals_${TIMESTAMP}.json
  - CSV: mixed_intervals_${TIMESTAMP}.csv
  - HTML: summary_phase1_100vu_intervals_*.html

## Performance Analysis with Intervals

### Expected Behavior
- **Lower Request Rate**: Due to 1-2 minute intervals between operations
- **More Realistic Load**: Simulates actual user behavior patterns
- **Better Resource Utilization**: Gives system time to recover between requests
- **Realistic Session Duration**: Extended test duration matches real user sessions

### Key Metrics to Compare
- **Requests per Second**: Should be significantly lower due to intervals
- **Response Times**: Should be better due to reduced concurrent load
- **Error Rates**: Should be lower due to more realistic load patterns
- **Resource Usage**: More sustainable resource consumption

### Analysis Commands

#### Compare Request Rates (Should be Lower)
\`\`\`bash
echo "=== Request Rate Comparison (with intervals) ==="
echo "Profile with Intervals: \$(cat reports/interval-tests/profile_intervals_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.rate') req/s"
echo "Job with Intervals: \$(cat reports/interval-tests/job_intervals_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.rate') req/s"
echo "Mixed with Intervals: \$(cat reports/interval-tests/mixed_intervals_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.rate') req/s"
\`\`\`

#### Compare Response Times (Should be Better)
\`\`\`bash
echo "=== Response Time Comparison (with intervals) ==="
echo "Profile with Intervals: \$(cat reports/interval-tests/profile_intervals_${TIMESTAMP}.json | jq -r '.metrics.http_req_duration.values."p(95)"') ms"
echo "Job with Intervals: \$(cat reports/interval-tests/job_intervals_${TIMESTAMP}.json | jq -r '.metrics.http_req_duration.values."p(95)"') ms"
echo "Mixed with Intervals: \$(cat reports/interval-tests/mixed_intervals_${TIMESTAMP}.json | jq -r '.metrics.http_req_duration.values."p(95)"') ms"
\`\`\`

#### Compare Error Rates (Should be Lower)
\`\`\`bash
echo "=== Error Rate Comparison (with intervals) ==="
echo "Profile with Intervals: \$(cat reports/interval-tests/profile_intervals_${TIMESTAMP}.json | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
echo "Job with Intervals: \$(cat reports/interval-tests/job_intervals_${TIMESTAMP}.json | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
echo "Mixed with Intervals: \$(cat reports/interval-tests/mixed_intervals_${TIMESTAMP}.json | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
\`\`\`

## Benefits of Interval Testing

### Realistic User Simulation
- **Thinking Time**: Users don't immediately click after each operation
- **Reading Time**: Users spend time reading content and making decisions
- **Navigation Time**: Users browse and explore before taking actions
- **Break Time**: Users take breaks during longer sessions

### System Benefits
- **Resource Recovery**: System has time to process and recover between requests
- **Cache Effectiveness**: Better cache hit rates due to realistic access patterns
- **Database Performance**: Reduced database contention and better query performance
- **Memory Management**: Better garbage collection and memory management

### Testing Benefits
- **Sustainable Load**: More realistic and sustainable load patterns
- **Better Insights**: More accurate performance characteristics
- **Real-world Scenarios**: Closer to actual production usage
- **Capacity Planning**: Better data for realistic capacity planning

## Comparison with Non-Interval Tests

To compare with tests without intervals, run the same scenarios without intervals:

\`\`\`bash
# Run without intervals for comparison
k6 run tests/local/profile-only-100vu.js --out json=profile_no_intervals.json
k6 run tests/local/job-only-100vu.js --out json=job_no_intervals.json

# Compare request rates
echo "Profile without intervals: \$(cat profile_no_intervals.json | jq -r '.metrics.http_reqs.values.rate') req/s"
echo "Profile with intervals: \$(cat reports/interval-tests/profile_intervals_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.rate') req/s"
\`\`\`

## Next Steps
1. Review HTML reports for visual analysis
2. Compare interval vs non-interval test results
3. Analyze the impact of realistic user behavior on system performance
4. Use interval test data for more accurate capacity planning
5. Consider implementing interval-based testing in regular performance monitoring

## Performance Benchmarks (with Intervals)
- **Excellent**: Error rate < 2%, P95 < 2s (should be better due to intervals)
- **Good**: Error rate < 5%, P95 < 3s
- **Acceptable**: Error rate < 8%, P95 < 5s
- **Needs Attention**: Error rate > 8% or P95 > 5s
EOF

echo "📋 Comparison report generated: reports/interval-tests/interval_tests_comparison_${TIMESTAMP}.md"
echo ""

# Quick analysis if jq is available
if command -v jq &> /dev/null; then
    echo "📈 Quick Performance Analysis (with Intervals):"
    echo ""
    
    echo "   📊 Request Rates (Should be Lower due to Intervals):"
    echo "     • Profile with Intervals: $(cat reports/interval-tests/profile_intervals_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.rate // "N/A"') req/s"
    echo "     • Job with Intervals: $(cat reports/interval-tests/job_intervals_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.rate // "N/A"') req/s"
    echo "     • Mixed with Intervals: $(cat reports/interval-tests/mixed_intervals_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.rate // "N/A"') req/s"
    echo ""
    
    echo "   📊 Response Times (Should be Better due to Intervals):"
    echo "     • Profile with Intervals: $(cat reports/interval-tests/profile_intervals_${TIMESTAMP}.json | jq -r '.metrics.http_req_duration.values."p(95)" // "N/A"') ms"
    echo "     • Job with Intervals: $(cat reports/interval-tests/job_intervals_${TIMESTAMP}.json | jq -r '.metrics.http_req_duration.values."p(95)" // "N/A"') ms"
    echo "     • Mixed with Intervals: $(cat reports/interval-tests/mixed_intervals_${TIMESTAMP}.json | jq -r '.metrics.http_req_duration.values."p(95)" // "N/A"') ms"
    echo ""
    
    echo "   📊 Error Rates (Should be Lower due to Intervals):"
    echo "     • Profile with Intervals: $(cat reports/interval-tests/profile_intervals_${TIMESTAMP}.json | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
    echo "     • Job with Intervals: $(cat reports/interval-tests/job_intervals_${TIMESTAMP}.json | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
    echo "     • Mixed with Intervals: $(cat reports/interval-tests/mixed_intervals_${TIMESTAMP}.json | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
else
    echo "💡 Install 'jq' for detailed metrics analysis"
fi

echo ""
echo "🎉 All interval tests completed successfully!"
echo ""
echo "📊 Results Available:"
echo "   • Profile HTML Report: summary_profile_only_100vu_intervals_*.html"
echo "   • Job HTML Report: summary_job_only_100vu_intervals_*.html"
echo "   • Mixed HTML Report: summary_phase1_100vu_intervals_*.html"
echo "   • JSON Data: reports/interval-tests/*_intervals_${TIMESTAMP}.json"
echo "   • CSV Data: reports/interval-tests/*_intervals_${TIMESTAMP}.csv"
echo "   • Comparison Report: reports/interval-tests/interval_tests_comparison_${TIMESTAMP}.md"
echo ""
echo "💡 Next Steps:"
echo "   1. Compare interval vs non-interval test results"
echo "   2. Analyze the impact of realistic user behavior"
echo "   3. Use interval data for accurate capacity planning"
echo "   4. Consider implementing interval-based testing in CI/CD"