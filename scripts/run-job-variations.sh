#!/bin/bash

# Job Variations Test Runner - Multiple Job-Only Test Types
echo "💼 Running Job Scenario Variations (100 VUs Each)"
echo "================================================="
echo "🏠 Testing different job operation patterns!"
echo ""

# Create reports directory
mkdir -p reports/job-variations

# Get timestamp for this test run
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
echo "📊 Test Run ID: $TIMESTAMP"
echo ""

# Test 1: Comprehensive Job Test (All scenarios)
echo "💼 Test 1: Comprehensive Job Test (All 5 scenarios)"
echo "Duration: ~9 minutes"
echo "Focus: Complete job functionality coverage"
echo ""

k6 run tests/local/job-only-100vu.js \
  --out json=reports/job-variations/comprehensive_job_${TIMESTAMP}.json \
  --out csv=reports/job-variations/comprehensive_job_${TIMESTAMP}.csv

echo ""
echo "✅ Comprehensive job test completed!"
echo ""

# Wait between tests
echo "⏳ Waiting 2 minutes before next test..."
sleep 120

# Test 2: Job-Heavy Test (Core operations focus)
echo "🔥 Test 2: Job-Heavy Test (Core operations focus)"
echo "Duration: ~9 minutes"
echo "Focus: Most common job operations (80% dashboard + search)"
echo ""

k6 run tests/local/job-heavy-100vu.js \
  --out json=reports/job-variations/heavy_job_${TIMESTAMP}.json \
  --out csv=reports/job-variations/heavy_job_${TIMESTAMP}.csv

echo ""
echo "✅ Job-heavy test completed!"
echo ""

# Wait between tests
echo "⏳ Waiting 2 minutes before next test..."
sleep 120

# Test 3: Job Search Test (Search and browse focus)
echo "🔍 Test 3: Job Search Test (Search and browse focus)"
echo "Duration: ~9 minutes"
echo "Focus: Search operations (80% search + browse)"
echo ""

k6 run tests/local/job-search-100vu.js \
  --out json=reports/job-variations/search_job_${TIMESTAMP}.json \
  --out csv=reports/job-variations/search_job_${TIMESTAMP}.csv

echo ""
echo "✅ Job search test completed!"
echo ""

# Wait between tests
echo "⏳ Waiting 2 minutes before next test..."
sleep 120

# Test 4: Job Actions Test (Application and save focus)
echo "⚡ Test 4: Job Actions Test (Application and save focus)"
echo "Duration: ~9 minutes"
echo "Focus: Action operations (50% apply + save actions)"
echo ""

k6 run tests/local/job-actions-100vu.js \
  --out json=reports/job-variations/actions_job_${TIMESTAMP}.json \
  --out csv=reports/job-variations/actions_job_${TIMESTAMP}.csv

echo ""
echo "✅ Job actions test completed!"
echo ""

# Wait between tests
echo "⏳ Waiting 2 minutes before final test..."
sleep 120

# Test 5: Job Dashboard Test (Dashboard operations only)
echo "📊 Test 5: Job Dashboard Test (Dashboard operations only)"
echo "Duration: ~9 minutes"
echo "Focus: Dashboard operations (100% complex AJAX dashboard)"
echo ""

k6 run tests/local/job-dashboard-100vu.js \
  --out json=reports/job-variations/dashboard_job_${TIMESTAMP}.json \
  --out csv=reports/job-variations/dashboard_job_${TIMESTAMP}.csv

echo ""
echo "✅ Job dashboard test completed!"
echo ""

# Generate comparison report
echo "📈 Generating Job Variations Comparison Report..."

cat > reports/job-variations/job_variations_comparison_${TIMESTAMP}.md << EOF
# Job Scenario Variations Comparison Report

## Test Run Information
- **Test Date**: $(date)
- **Test Run ID**: $TIMESTAMP
- **Environment**: Local execution
- **VUs per Test**: 100
- **Total Duration**: ~55 minutes (including wait times)

## Test Variations Executed

### Test 1: Comprehensive Job Test
- **Duration**: 9 minutes
- **Focus**: Complete job functionality (all 5 scenarios)
- **Distribution**: Balanced across all job operations
- **Use Case**: Overall job system performance
- **Reports**: 
  - JSON: comprehensive_job_${TIMESTAMP}.json
  - CSV: comprehensive_job_${TIMESTAMP}.csv
  - HTML: summary_job_only_100vu_*.html

### Test 2: Job-Heavy Test
- **Duration**: 9 minutes
- **Focus**: Core job operations (80% most common operations)
- **Distribution**: 
  - findWorkLanding: 45%
  - searchJobs: 35%
  - getJobInfo: 12%
  - applyJob: 5%
  - saveJob: 3%
- **Use Case**: Typical user behavior patterns
- **Reports**: 
  - JSON: heavy_job_${TIMESTAMP}.json
  - CSV: heavy_job_${TIMESTAMP}.csv
  - HTML: summary_job_heavy_100vu_*.html

### Test 3: Job Search Test
- **Duration**: 9 minutes
- **Focus**: Search and browse operations (80% search operations)
- **Distribution**: 
  - searchJobs: 55%
  - findWorkLanding: 25%
  - getJobInfo: 20%
- **Use Case**: Search-heavy scenarios (job hunting)
- **Reports**: 
  - JSON: search_job_${TIMESTAMP}.json
  - CSV: search_job_${TIMESTAMP}.csv
  - HTML: summary_job_search_100vu_*.html

### Test 4: Job Actions Test
- **Duration**: 9 minutes
- **Focus**: Application and save actions (50% action operations)
- **Distribution**: 
  - applyJob: 35%
  - getJobInfo: 20%
  - saveJob: 15%
  - searchJobs: 15%
  - findWorkLanding: 15%
- **Use Case**: Action-heavy scenarios (applying for jobs)
- **Reports**: 
  - JSON: actions_job_${TIMESTAMP}.json
  - CSV: actions_job_${TIMESTAMP}.csv
  - HTML: summary_job_actions_100vu_*.html

### Test 5: Job Dashboard Test
- **Duration**: 9 minutes
- **Focus**: Dashboard operations only (100% dashboard operations)
- **Distribution**: 
  - findWorkLanding: 100%
- **Use Case**: Dashboard-heavy scenarios (complex AJAX operations)
- **Reports**: 
  - JSON: dashboard_job_${TIMESTAMP}.json
  - CSV: dashboard_job_${TIMESTAMP}.csv
  - HTML: summary_job_dashboard_100vu_*.html

## Performance Analysis Commands

### Compare Response Times Across Variations
\`\`\`bash
echo "=== Response Time Comparison ==="
echo "Comprehensive: \$(cat reports/job-variations/comprehensive_job_${TIMESTAMP}.json | jq -r '.metrics.http_req_duration.values."p(95)"') ms"
echo "Heavy Load: \$(cat reports/job-variations/heavy_job_${TIMESTAMP}.json | jq -r '.metrics.http_req_duration.values."p(95)"') ms"
echo "Search Focus: \$(cat reports/job-variations/search_job_${TIMESTAMP}.json | jq -r '.metrics.http_req_duration.values."p(95)"') ms"
echo "Actions Focus: \$(cat reports/job-variations/actions_job_${TIMESTAMP}.json | jq -r '.metrics.http_req_duration.values."p(95)"') ms"
echo "Dashboard Only: \$(cat reports/job-variations/dashboard_job_${TIMESTAMP}.json | jq -r '.metrics.http_req_duration.values."p(95)"') ms"
\`\`\`

### Compare Error Rates
\`\`\`bash
echo "=== Error Rate Comparison ==="
echo "Comprehensive: \$(cat reports/job-variations/comprehensive_job_${TIMESTAMP}.json | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
echo "Heavy Load: \$(cat reports/job-variations/heavy_job_${TIMESTAMP}.json | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
echo "Search Focus: \$(cat reports/job-variations/search_job_${TIMESTAMP}.json | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
echo "Actions Focus: \$(cat reports/job-variations/actions_job_${TIMESTAMP}.json | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
echo "Dashboard Only: \$(cat reports/job-variations/dashboard_job_${TIMESTAMP}.json | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
\`\`\`

### Compare Throughput
\`\`\`bash
echo "=== Throughput Comparison ==="
echo "Comprehensive: \$(cat reports/job-variations/comprehensive_job_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.rate') req/s"
echo "Heavy Load: \$(cat reports/job-variations/heavy_job_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.rate') req/s"
echo "Search Focus: \$(cat reports/job-variations/search_job_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.rate') req/s"
echo "Actions Focus: \$(cat reports/job-variations/actions_job_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.rate') req/s"
echo "Dashboard Only: \$(cat reports/job-variations/dashboard_job_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.rate') req/s"
\`\`\`

### Generate Comparison CSV
\`\`\`bash
echo "TestType,TotalRequests,AvgResponseTime,P95ResponseTime,ErrorRate,RequestRate" > job_comparison_${TIMESTAMP}.csv

# Extract metrics for each test
for test in comprehensive heavy search actions dashboard; do
    file="reports/job-variations/\${test}_job_${TIMESTAMP}.json"
    if [ -f "\$file" ]; then
        reqs=\$(cat \$file | jq -r '.metrics.http_reqs.values.count')
        avg=\$(cat \$file | jq -r '.metrics.http_req_duration.values.avg')
        p95=\$(cat \$file | jq -r '.metrics.http_req_duration.values."p(95)"')
        err=\$(cat \$file | jq -r '.metrics.http_req_failed.values.rate')
        rate=\$(cat \$file | jq -r '.metrics.http_reqs.values.rate')
        echo "\$test,\$reqs,\$avg,\$p95,\$err,\$rate" >> job_comparison_${TIMESTAMP}.csv
    fi
done
\`\`\`

## Expected Performance Insights

### Operation Type Analysis
- **Search Operations** should show consistent performance with pagination
- **Dashboard Operations** will likely show higher complexity due to AJAX calls
- **Action Operations** may show variable performance due to database writes
- **Comprehensive Test** provides baseline for all operations

### Performance Characteristics
- **Dashboard Test** (Most Complex): Multiple parallel AJAX requests
- **Search Test** (Medium Complexity): Database queries with pagination
- **Actions Test** (Variable): Write operations with validation
- **Heavy Load Test** (Realistic): Typical user behavior patterns

### Optimization Opportunities
- **Search Performance**: Analyze search query optimization
- **Dashboard Efficiency**: Review AJAX call optimization
- **Action Processing**: Optimize application submission flow
- **API Performance**: Compare different endpoint performance

## Next Steps
1. Review HTML reports for visual analysis
2. Compare JSON metrics for detailed performance data
3. Analyze CSV files for time-series trends
4. Identify optimization opportunities for each operation type
5. Plan targeted performance improvements

## Performance Benchmarks
- **Excellent**: Error rate < 8%, P95 < 4s
- **Good**: Error rate < 12%, P95 < 6s
- **Acceptable**: Error rate < 15%, P95 < 8s
- **Needs Attention**: Error rate > 15% or P95 > 8s
EOF

echo "📋 Comparison report generated: reports/job-variations/job_variations_comparison_${TIMESTAMP}.md"
echo ""

# Quick analysis if jq is available
if command -v jq &> /dev/null; then
    echo "📈 Quick Performance Comparison:"
    echo ""
    
    echo "   📊 Response Time (95th Percentile):"
    echo "     • Comprehensive: $(cat reports/job-variations/comprehensive_job_${TIMESTAMP}.json | jq -r '.metrics.http_req_duration.values."p(95)" // "N/A"') ms"
    echo "     • Heavy Load: $(cat reports/job-variations/heavy_job_${TIMESTAMP}.json | jq -r '.metrics.http_req_duration.values."p(95)" // "N/A"') ms"
    echo "     • Search Focus: $(cat reports/job-variations/search_job_${TIMESTAMP}.json | jq -r '.metrics.http_req_duration.values."p(95)" // "N/A"') ms"
    echo "     • Actions Focus: $(cat reports/job-variations/actions_job_${TIMESTAMP}.json | jq -r '.metrics.http_req_duration.values."p(95)" // "N/A"') ms"
    echo "     • Dashboard Only: $(cat reports/job-variations/dashboard_job_${TIMESTAMP}.json | jq -r '.metrics.http_req_duration.values."p(95)" // "N/A"') ms"
    echo ""
    
    echo "   📊 Error Rates:"
    echo "     • Comprehensive: $(cat reports/job-variations/comprehensive_job_${TIMESTAMP}.json | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
    echo "     • Heavy Load: $(cat reports/job-variations/heavy_job_${TIMESTAMP}.json | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
    echo "     • Search Focus: $(cat reports/job-variations/search_job_${TIMESTAMP}.json | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
    echo "     • Actions Focus: $(cat reports/job-variations/actions_job_${TIMESTAMP}.json | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
    echo "     • Dashboard Only: $(cat reports/job-variations/dashboard_job_${TIMESTAMP}.json | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
    echo ""
    
    echo "   📊 Throughput (Requests/Second):"
    echo "     • Comprehensive: $(cat reports/job-variations/comprehensive_job_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.rate // "N/A"') req/s"
    echo "     • Heavy Load: $(cat reports/job-variations/heavy_job_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.rate // "N/A"') req/s"
    echo "     • Search Focus: $(cat reports/job-variations/search_job_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.rate // "N/A"') req/s"
    echo "     • Actions Focus: $(cat reports/job-variations/actions_job_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.rate // "N/A"') req/s"
    echo "     • Dashboard Only: $(cat reports/job-variations/dashboard_job_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.rate // "N/A"') req/s"
else
    echo "💡 Install 'jq' for detailed metrics analysis"
fi

echo ""
echo "🎉 All job variation tests completed successfully!"
echo ""
echo "📊 Results Available:"
echo "   • Comprehensive HTML Report: summary_job_only_100vu_*.html"
echo "   • Heavy Load HTML Report: summary_job_heavy_100vu_*.html"
echo "   • Search Focus HTML Report: summary_job_search_100vu_*.html"
echo "   • Actions Focus HTML Report: summary_job_actions_100vu_*.html"
echo "   • Dashboard Only HTML Report: summary_job_dashboard_100vu_*.html"
echo "   • JSON Data: reports/job-variations/*_job_${TIMESTAMP}.json"
echo "   • CSV Data: reports/job-variations/*_job_${TIMESTAMP}.csv"
echo "   • Comparison Report: reports/job-variations/job_variations_comparison_${TIMESTAMP}.md"
echo ""
echo "💡 Next Steps:"
echo "   1. Review HTML reports for visual comparison"
echo "   2. Analyze JSON data for detailed metrics"
echo "   3. Compare performance characteristics across variations"
echo "   4. Identify optimization opportunities for each operation type"