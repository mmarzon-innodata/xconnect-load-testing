#!/bin/bash

# Specialized Test Runner - Profile-Only and Job-Only Tests
echo "🎯 Running Specialized 100 VU Tests"
echo "==================================="
echo "🏠 Testing profile and job scenarios separately!"
echo ""

# Create reports directory
mkdir -p reports/specialized

# Get timestamp for this test run
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
echo "📊 Test Run ID: $TIMESTAMP"
echo ""

# Profile-Only Test
echo "👤 Running Profile-Only Test (100 VUs)"
echo "Duration: ~9 minutes"
echo "Focus: All profile scenarios only"
echo ""

k6 run tests/local/profile-only-100vu.js \
  --out json=reports/specialized/profile_only_100vu_${TIMESTAMP}.json \
  --out csv=reports/specialized/profile_only_100vu_${TIMESTAMP}.csv

echo ""
echo "✅ Profile-only test completed!"
echo ""

# Wait between tests
echo "⏳ Waiting 2 minutes before job test..."
sleep 120

# Job-Only Test
echo "💼 Running Job-Only Test (100 VUs)"
echo "Duration: ~9 minutes"
echo "Focus: All job scenarios only"
echo ""

k6 run tests/local/job-only-100vu.js \
  --out json=reports/specialized/job_only_100vu_${TIMESTAMP}.json \
  --out csv=reports/specialized/job_only_100vu_${TIMESTAMP}.csv

echo ""
echo "✅ Job-only test completed!"
echo ""

# Generate comparison report
echo "📈 Generating Comparison Report..."

cat > reports/specialized/specialized_comparison_${TIMESTAMP}.md << EOF
# Specialized Test Comparison Report

## Test Run Information
- **Test Date**: $(date)
- **Test Run ID**: $TIMESTAMP
- **Environment**: Local execution
- **VUs per Test**: 100

## Tests Executed

### Profile-Only Test
- **Duration**: 9 minutes (2m ramp-up + 5m steady + 2m ramp-down)
- **Focus**: All profile scenarios (11 scenarios)
- **Reports**: 
  - JSON: profile_only_100vu_${TIMESTAMP}.json
  - CSV: profile_only_100vu_${TIMESTAMP}.csv
  - HTML: summary_profile_only_100vu_*.html

#### Profile Scenario Distribution:
- **userProfileLanding**: 25% (core operations)
- **updatePositionTitle**: 17% (frequent updates)
- **uploadPhoto**: 8% (file operations)
- **seePublicView**: 8% (read operations)
- **updateProfileOverview**: 9% (text updates)
- **manageLanguage**: 8% (CRUD operations)
- **updateWorkPreference**: 8% (form submissions)
- **addEducation**: 5% (complex operations)
- **updateBankInfo**: 5% (sensitive data)
- **addDocuments**: 4% (file uploads)
- **saveToICAP**: 3% (external integration)

### Job-Only Test
- **Duration**: 9 minutes (2m ramp-up + 5m steady + 2m ramp-down)
- **Focus**: All job scenarios (5 scenarios)
- **Reports**: 
  - JSON: job_only_100vu_${TIMESTAMP}.json
  - CSV: job_only_100vu_${TIMESTAMP}.csv
  - HTML: summary_job_only_100vu_*.html

#### Job Scenario Distribution:
- **findWorkLanding**: 38% (dashboard with AJAX)
- **searchJobs**: 32% (search functionality)
- **getJobInfo**: 18% (detail viewing)
- **applyJob**: 7% (application submission)
- **saveJob**: 5% (bookmark functionality)

## Performance Analysis Commands

### Compare Response Times
\`\`\`bash
# Profile test metrics
cat reports/specialized/profile_only_100vu_${TIMESTAMP}.json | jq '.metrics.http_req_duration.values'

# Job test metrics
cat reports/specialized/job_only_100vu_${TIMESTAMP}.json | jq '.metrics.http_req_duration.values'
\`\`\`

### Compare Error Rates
\`\`\`bash
# Profile test error rate
cat reports/specialized/profile_only_100vu_${TIMESTAMP}.json | jq '.metrics.http_req_failed.values.rate'

# Job test error rate
cat reports/specialized/job_only_100vu_${TIMESTAMP}.json | jq '.metrics.http_req_failed.values.rate'
\`\`\`

### Generate Comparison CSV
\`\`\`bash
echo "TestType,TotalRequests,AvgResponseTime,P95ResponseTime,ErrorRate,RequestRate" > comparison_${TIMESTAMP}.csv

# Profile metrics
PROFILE_REQS=\$(cat reports/specialized/profile_only_100vu_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.count')
PROFILE_AVG=\$(cat reports/specialized/profile_only_100vu_${TIMESTAMP}.json | jq -r '.metrics.http_req_duration.values.avg')
PROFILE_P95=\$(cat reports/specialized/profile_only_100vu_${TIMESTAMP}.json | jq -r '.metrics.http_req_duration.values."p(95)"')
PROFILE_ERR=\$(cat reports/specialized/profile_only_100vu_${TIMESTAMP}.json | jq -r '.metrics.http_req_failed.values.rate')
PROFILE_RATE=\$(cat reports/specialized/profile_only_100vu_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.rate')

echo "Profile-Only,\$PROFILE_REQS,\$PROFILE_AVG,\$PROFILE_P95,\$PROFILE_ERR,\$PROFILE_RATE" >> comparison_${TIMESTAMP}.csv

# Job metrics
JOB_REQS=\$(cat reports/specialized/job_only_100vu_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.count')
JOB_AVG=\$(cat reports/specialized/job_only_100vu_${TIMESTAMP}.json | jq -r '.metrics.http_req_duration.values.avg')
JOB_P95=\$(cat reports/specialized/job_only_100vu_${TIMESTAMP}.json | jq -r '.metrics.http_req_duration.values."p(95)"')
JOB_ERR=\$(cat reports/specialized/job_only_100vu_${TIMESTAMP}.json | jq -r '.metrics.http_req_failed.values.rate')
JOB_RATE=\$(cat reports/specialized/job_only_100vu_${TIMESTAMP}.json | jq -r '.metrics.http_reqs.values.rate')

echo "Job-Only,\$JOB_REQS,\$JOB_AVG,\$JOB_P95,\$JOB_ERR,\$JOB_RATE" >> comparison_${TIMESTAMP}.csv
\`\`\`

## Expected Insights

### Profile Performance Characteristics
- **File Upload Impact**: uploadPhoto and addDocuments may show higher response times
- **CRUD Operations**: manageLanguage and addEducation complexity
- **External Integration**: saveToICAP performance with external systems
- **Form Processing**: updateWorkPreference and updateBankInfo efficiency

### Job Performance Characteristics
- **Dashboard Complexity**: findWorkLanding with multiple AJAX calls
- **Search Performance**: searchJobs with pagination and filtering
- **API Efficiency**: getJobInfo JSON response times
- **Transaction Processing**: applyJob and saveJob submission performance

### Comparison Points
- **Response Time Distribution**: Which area has more consistent performance?
- **Error Patterns**: Which scenarios are more prone to failures?
- **Throughput Differences**: Which area can handle more requests per second?
- **Resource Utilization**: Which area is more resource-intensive?

## Next Steps
1. Review HTML reports for visual analysis
2. Compare JSON metrics for detailed performance data
3. Analyze CSV files for time-series trends
4. Identify optimization opportunities for each area
5. Plan targeted performance improvements

## Performance Benchmarks
- **Excellent**: Error rate < 5%, P95 < 3s
- **Good**: Error rate < 10%, P95 < 5s
- **Acceptable**: Error rate < 20%, P95 < 10s
- **Needs Attention**: Error rate > 20% or P95 > 10s
EOF

echo "📋 Comparison report generated: reports/specialized/specialized_comparison_${TIMESTAMP}.md"
echo ""

# Quick analysis if jq is available
if command -v jq &> /dev/null; then
    echo "📈 Quick Performance Comparison:"
    echo ""
    
    PROFILE_JSON="reports/specialized/profile_only_100vu_${TIMESTAMP}.json"
    JOB_JSON="reports/specialized/job_only_100vu_${TIMESTAMP}.json"
    
    if [ -f "$PROFILE_JSON" ] && [ -f "$JOB_JSON" ]; then
        echo "   👤 Profile-Only Test:"
        echo "     • Total Requests: $(cat $PROFILE_JSON | jq -r '.metrics.http_reqs.values.count // "N/A"')"
        echo "     • Average Response Time: $(cat $PROFILE_JSON | jq -r '.metrics.http_req_duration.values.avg // "N/A"') ms"
        echo "     • 95th Percentile: $(cat $PROFILE_JSON | jq -r '.metrics.http_req_duration.values."p(95)" // "N/A"') ms"
        echo "     • Error Rate: $(cat $PROFILE_JSON | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
        echo "     • Request Rate: $(cat $PROFILE_JSON | jq -r '.metrics.http_reqs.values.rate // "N/A"') req/s"
        echo ""
        
        echo "   💼 Job-Only Test:"
        echo "     • Total Requests: $(cat $JOB_JSON | jq -r '.metrics.http_reqs.values.count // "N/A"')"
        echo "     • Average Response Time: $(cat $JOB_JSON | jq -r '.metrics.http_req_duration.values.avg // "N/A"') ms"
        echo "     • 95th Percentile: $(cat $JOB_JSON | jq -r '.metrics.http_req_duration.values."p(95)" // "N/A"') ms"
        echo "     • Error Rate: $(cat $JOB_JSON | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
        echo "     • Request Rate: $(cat $JOB_JSON | jq -r '.metrics.http_reqs.values.rate // "N/A"') req/s"
        echo ""
        
        # Performance comparison
        PROFILE_P95=$(cat $PROFILE_JSON | jq -r '.metrics.http_req_duration.values."p(95)" // 0')
        JOB_P95=$(cat $JOB_JSON | jq -r '.metrics.http_req_duration.values."p(95)" // 0')
        
        echo "   📊 Performance Comparison:"
        if (( $(echo "$PROFILE_P95 < $JOB_P95" | bc -l) )); then
            echo "     • Profile scenarios are faster (lower P95)"
        elif (( $(echo "$JOB_P95 < $PROFILE_P95" | bc -l) )); then
            echo "     • Job scenarios are faster (lower P95)"
        else
            echo "     • Similar performance between profile and job scenarios"
        fi
    fi
else
    echo "💡 Install 'jq' for detailed metrics analysis"
fi

echo ""
echo "🎉 Specialized tests completed successfully!"
echo ""
echo "📊 Results Available:"
echo "   • Profile HTML Report: summary_profile_only_100vu_*.html"
echo "   • Job HTML Report: summary_job_only_100vu_*.html"
echo "   • JSON Data: reports/specialized/profile_only_100vu_${TIMESTAMP}.json"
echo "   • JSON Data: reports/specialized/job_only_100vu_${TIMESTAMP}.json"
echo "   • CSV Data: reports/specialized/*.csv"
echo "   • Comparison Report: reports/specialized/specialized_comparison_${TIMESTAMP}.md"
echo ""
echo "💡 Next Steps:"
echo "   1. Review HTML reports for visual comparison"
echo "   2. Analyze JSON data for detailed metrics"
echo "   3. Compare performance characteristics"
echo "   4. Identify optimization opportunities"