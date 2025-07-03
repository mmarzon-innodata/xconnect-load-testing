#!/bin/bash

# Profile Variations Test Runner - Multiple Profile-Only Test Types
echo "🎯 Running Profile Scenario Variations (100 VUs Each)"
echo "====================================================="
echo "🏠 Testing different profile operation patterns!"
echo ""

# Create reports directory
mkdir -p reports/profile-variations

# Get timestamp for this test run
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
echo "📊 Test Run ID: $TIMESTAMP"
echo ""

# Test 1: Comprehensive Profile Test (All scenarios)
echo "👤 Test 1: Comprehensive Profile Test (All 11 scenarios)"
echo "Duration: ~9 minutes"
echo "Focus: Complete profile functionality coverage"
echo ""

k6 run tests/local/profile-only-100vu.js \
  --out json=reports/profile-variations/comprehensive_profile_${TIMESTAMP}.json \
  --out csv=reports/profile-variations/comprehensive_profile_${TIMESTAMP}.csv

echo ""
echo "✅ Comprehensive profile test completed!"
echo ""

# Wait between tests
echo "⏳ Waiting 2 minutes before next test..."
sleep 120

# Test 2: Profile-Heavy Test (Core operations focus)
echo "🔥 Test 2: Profile-Heavy Test (Core operations focus)"
echo "Duration: ~9 minutes"
echo "Focus: Most common profile operations (80% core operations)"
echo ""

k6 run tests/local/profile-heavy-100vu.js \
  --out json=reports/profile-variations/heavy_profile_${TIMESTAMP}.json \
  --out csv=reports/profile-variations/heavy_profile_${TIMESTAMP}.csv

echo ""
echo "✅ Profile-heavy test completed!"
echo ""

# Wait between tests
echo "⏳ Waiting 2 minutes before next test..."
sleep 120

# Test 3: Profile CRUD Test (Data modification focus)
echo "✏️  Test 3: Profile CRUD Test (Data modification focus)"
echo "Duration: ~9 minutes"
echo "Focus: Create/Update/Delete operations (98% write operations)"
echo ""

k6 run tests/local/profile-crud-100vu.js \
  --out json=reports/profile-variations/crud_profile_${TIMESTAMP}.json \
  --out csv=reports/profile-variations/crud_profile_${TIMESTAMP}.csv

echo ""
echo "✅ Profile CRUD test completed!"
echo ""

# Wait between tests
echo "⏳ Waiting 2 minutes before final test..."
sleep 120

# Test 4: Profile Read-Only Test (Read operations only)
echo "📖 Test 4: Profile Read-Only Test (Read operations only)"
echo "Duration: ~9 minutes"
echo "Focus: Read operations only (100% read operations)"
echo ""

k6 run tests/local/profile-read-100vu.js \
  --out json=reports/profile-variations/read_profile_${TIMESTAMP}.json \
  --out csv=reports/profile-variations/read_profile_${TIMESTAMP}.csv

echo ""
echo "✅ Profile read-only test completed!"
echo ""

# Generate comparison report
echo "📈 Generating Profile Variations Comparison Report..."

cat > reports/profile-variations/profile_variations_comparison_${TIMESTAMP}.md << EOF
# Profile Scenario Variations Comparison Report

## Test Run Information
- **Test Date**: $(date)
- **Test Run ID**: $TIMESTAMP
- **Environment**: Local execution
- **VUs per Test**: 100
- **Total Duration**: ~45 minutes (including wait times)

## Test Variations Executed

### Test 1: Comprehensive Profile Test
- **Duration**: 9 minutes
- **Focus**: Complete profile functionality (all 11 scenarios)
- **Distribution**: Balanced across all profile operations
- **Use Case**: Overall profile system performance
- **Reports**: 
  - JSON: comprehensive_profile_${TIMESTAMP}.json
  - CSV: comprehensive_profile_${TIMESTAMP}.csv
  - HTML: summary_profile_only_100vu_*.html

### Test 2: Profile-Heavy Test
- **Duration**: 9 minutes
- **Focus**: Core profile operations (80% most common operations)
- **Distribution**: 
  - userProfileLanding: 40%
  - updatePositionTitle: 25%
  - updateProfileOverview: 15%
  - seePublicView: 10%
  - Others: 10%
- **Use Case**: Typical user behavior patterns
- **Reports**: 
  - JSON: heavy_profile_${TIMESTAMP}.json
  - CSV: heavy_profile_${TIMESTAMP}.csv
  - HTML: summary_profile_heavy_100vu_*.html

### Test 3: Profile CRUD Test
- **Duration**: 9 minutes
- **Focus**: Data modification operations (98% write operations)
- **Distribution**: 
  - updatePositionTitle: 20%
  - updateProfileOverview: 15%
  - manageLanguage: 15%
  - updateWorkPreference: 15%
  - addEducation: 10%
  - updateBankInfo: 10%
  - addDocuments: 7%
  - uploadPhoto: 4%
  - saveToICAP: 2%
  - userProfileLanding: 2%
- **Use Case**: Heavy data modification scenarios
- **Reports**: 
  - JSON: crud_profile_${TIMESTAMP}.json
  - CSV: crud_profile_${TIMESTAMP}.csv
  - HTML: summary_profile_crud_100vu_*.html

### Test 4: Profile Read-Only Test
- **Duration**: 9 minutes
- **Focus**: Read operations only (100% read operations)
- **Distribution**: 
  - userProfileLanding: 70%
  - seePublicView: 30%
- **Use Case**: Read-heavy scenarios (browsing, viewing)
- **Reports**: 
  - JSON: read_profile_${TIMESTAMP}.json
  - CSV: read_profile_${TIMESTAMP}.csv
  - HTML: summary_profile_read_100vu_*.html

## Performance Analysis Commands

### Compare Response Times Across Variations
\`\`\`bash
echo "=== Response Time Comparison ==="
echo "Comprehensive: \$(cat reports/profile-variations/comprehensive_profile_${TIMESTAMP}.json | jq -r '.metrics.http_req_duration.values."p(95)"') ms"
echo "Heavy Load: \$(cat reports/profile-variations/heavy_profile_${TIMESTAMP}.json | jq -r '.metrics.http_req_duration.values."p(95)"') ms"
echo "CRUD Focus: \$(cat reports/profile-variations/crud_profile_${TIMESTAMP}.json | jq -r '.metrics.http_req_duration.values."p(95)"') ms"
echo "Read Only: \$(cat reports/profile-variations/read_profile_${TIMESTAMP}.json | jq -r '.metrics.http_req_duration.values."p(95)"') ms"
\`\`\`

### Compare Error Rates
\`\`\`bash
echo "=== Error Rate Comparison ==="
echo "Comprehensive: \$(cat reports/profile-variations/comprehensive_profile_${TIMESTAMP}.json | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
echo "Heavy Load: \$(cat reports/profile-variations/heavy_profile_${TIMESTAMP}.json | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
echo "CRUD Focus: \$(cat reports/profile-variations/crud_profile_${TIMESTAMP}.json | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
echo "Read Only: \$(cat reports/profile-variations/read_profile_${TIMESTAMP}.json | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
\`\`\`

### Compare Throughput
\`\`\`bash
echo "=== Throughput Comparison ==="
echo "Comprehensive: \$(cat reports/profile-variations/comprehensive_profile_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.rate') req/s"
echo "Heavy Load: \$(cat reports/profile-variations/heavy_profile_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.rate') req/s"
echo "CRUD Focus: \$(cat reports/profile-variations/crud_profile_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.rate') req/s"
echo "Read Only: \$(cat reports/profile-variations/read_profile_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.rate') req/s"
\`\`\`

### Generate Comparison CSV
\`\`\`bash
echo "TestType,TotalRequests,AvgResponseTime,P95ResponseTime,ErrorRate,RequestRate" > profile_comparison_${TIMESTAMP}.csv

# Extract metrics for each test
for test in comprehensive heavy crud read; do
    file="reports/profile-variations/\${test}_profile_${TIMESTAMP}.json"
    if [ -f "\$file" ]; then
        reqs=\$(cat \$file | jq -r '.metrics.http_reqs.values.count')
        avg=\$(cat \$file | jq -r '.metrics.http_req_duration.values.avg')
        p95=\$(cat \$file | jq -r '.metrics.http_req_duration.values."p(95)"')
        err=\$(cat \$file | jq -r '.metrics.http_req_failed.values.rate')
        rate=\$(cat \$file | jq -r '.metrics.http_reqs.values.rate')
        echo "\$test,\$reqs,\$avg,\$p95,\$err,\$rate" >> profile_comparison_${TIMESTAMP}.csv
    fi
done
\`\`\`

## Expected Performance Insights

### Read vs Write Performance
- **Read-Only Test** should show the fastest response times and lowest error rates
- **CRUD Test** will likely show higher response times due to data modification complexity
- **Heavy Load Test** should show performance under typical usage patterns
- **Comprehensive Test** provides baseline for all operations

### Operation Complexity Analysis
- **File Operations** (uploadPhoto, addDocuments) may show higher latency
- **External Integration** (saveToICAP) may show variable performance
- **Form Processing** (updateWorkPreference, updateBankInfo) complexity impact
- **CRUD Operations** (manageLanguage, addEducation) database impact

### Optimization Opportunities
- **Caching Effectiveness**: Compare read-only vs comprehensive performance
- **Database Optimization**: Analyze CRUD-focused test results
- **File Handling**: Review upload operation performance
- **API Efficiency**: Compare different operation types

## Next Steps
1. Review HTML reports for visual analysis
2. Compare JSON metrics for detailed performance data
3. Analyze CSV files for time-series trends
4. Identify optimization opportunities for each operation type
5. Plan targeted performance improvements

## Performance Benchmarks
- **Excellent**: Error rate < 5%, P95 < 3s
- **Good**: Error rate < 10%, P95 < 5s
- **Acceptable**: Error rate < 15%, P95 < 7s
- **Needs Attention**: Error rate > 15% or P95 > 7s
EOF

echo "📋 Comparison report generated: reports/profile-variations/profile_variations_comparison_${TIMESTAMP}.md"
echo ""

# Quick analysis if jq is available
if command -v jq &> /dev/null; then
    echo "📈 Quick Performance Comparison:"
    echo ""
    
    echo "   📊 Response Time (95th Percentile):"
    echo "     • Comprehensive: $(cat reports/profile-variations/comprehensive_profile_${TIMESTAMP}.json | jq -r '.metrics.http_req_duration.values."p(95)" // "N/A"') ms"
    echo "     • Heavy Load: $(cat reports/profile-variations/heavy_profile_${TIMESTAMP}.json | jq -r '.metrics.http_req_duration.values."p(95)" // "N/A"') ms"
    echo "     • CRUD Focus: $(cat reports/profile-variations/crud_profile_${TIMESTAMP}.json | jq -r '.metrics.http_req_duration.values."p(95)" // "N/A"') ms"
    echo "     • Read Only: $(cat reports/profile-variations/read_profile_${TIMESTAMP}.json | jq -r '.metrics.http_req_duration.values."p(95)" // "N/A"') ms"
    echo ""
    
    echo "   📊 Error Rates:"
    echo "     • Comprehensive: $(cat reports/profile-variations/comprehensive_profile_${TIMESTAMP}.json | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
    echo "     • Heavy Load: $(cat reports/profile-variations/heavy_profile_${TIMESTAMP}.json | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
    echo "     • CRUD Focus: $(cat reports/profile-variations/crud_profile_${TIMESTAMP}.json | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
    echo "     • Read Only: $(cat reports/profile-variations/read_profile_${TIMESTAMP}.json | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
    echo ""
    
    echo "   📊 Throughput (Requests/Second):"
    echo "     • Comprehensive: $(cat reports/profile-variations/comprehensive_profile_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.rate // "N/A"') req/s"
    echo "     • Heavy Load: $(cat reports/profile-variations/heavy_profile_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.rate // "N/A"') req/s"
    echo "     • CRUD Focus: $(cat reports/profile-variations/crud_profile_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.rate // "N/A"') req/s"
    echo "     • Read Only: $(cat reports/profile-variations/read_profile_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.rate // "N/A"') req/s"
else
    echo "💡 Install 'jq' for detailed metrics analysis"
fi

echo ""
echo "🎉 All profile variation tests completed successfully!"
echo ""
echo "📊 Results Available:"
echo "   • Comprehensive HTML Report: summary_profile_only_100vu_*.html"
echo "   • Heavy Load HTML Report: summary_profile_heavy_100vu_*.html"
echo "   • CRUD Focus HTML Report: summary_profile_crud_100vu_*.html"
echo "   • Read Only HTML Report: summary_profile_read_100vu_*.html"
echo "   • JSON Data: reports/profile-variations/*_profile_${TIMESTAMP}.json"
echo "   • CSV Data: reports/profile-variations/*_profile_${TIMESTAMP}.csv"
echo "   • Comparison Report: reports/profile-variations/profile_variations_comparison_${TIMESTAMP}.md"
echo ""
echo "💡 Next Steps:"
echo "   1. Review HTML reports for visual comparison"
echo "   2. Analyze JSON data for detailed metrics"
echo "   3. Compare performance characteristics across variations"
echo "   4. Identify optimization opportunities for each operation type"