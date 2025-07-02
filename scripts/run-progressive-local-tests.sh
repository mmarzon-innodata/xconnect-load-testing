#!/bin/bash

# Progressive Local K6 Testing Script
# Runs tests locally with increasing VUs: 100 → 250 → 500 → 750 → 1000

echo "🚀 Starting Progressive Local K6 Testing"
echo "========================================"
echo "🏠 Running locally with unlimited VUs!"
echo ""

# Create reports directory
mkdir -p reports/progressive-local

# Get timestamp for this test run
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
echo "📊 Test Run ID: $TIMESTAMP"
echo ""

# Phase 1: 100 VUs
echo "🔥 Phase 1: Running 100 VU Test (Baseline)"
echo "Duration: ~9 minutes"
echo "Target: 100 VUs using base-config.js allocation"
echo ""

k6 run tests/local/progressive-100vu.js \
  --out json=reports/progressive-local/phase1_100vu_${TIMESTAMP}.json \
  --out csv=reports/progressive-local/phase1_100vu_${TIMESTAMP}.csv

echo ""
echo "✅ Phase 1 completed!"
echo ""

# Wait between phases
echo "⏳ Waiting 2 minutes before next phase..."
sleep 120

# Phase 2: 250 VUs
echo "🔥 Phase 2: Running 250 VU Test (2.5x Base)"
echo "Duration: ~10 minutes"
echo "Target: 250 VUs"
echo ""

k6 run tests/local/progressive-250vu.js \
  --out json=reports/progressive-local/phase2_250vu_${TIMESTAMP}.json \
  --out csv=reports/progressive-local/phase2_250vu_${TIMESTAMP}.csv

echo ""
echo "✅ Phase 2 completed!"
echo ""

# Wait between phases
echo "⏳ Waiting 2 minutes before next phase..."
sleep 120

# Phase 3: 500 VUs
echo "🔥 Phase 3: Running 500 VU Test (5x Base)"
echo "Duration: ~10 minutes"
echo "Target: 500 VUs"
echo ""

k6 run tests/local/progressive-500vu.js \
  --out json=reports/progressive-local/phase3_500vu_${TIMESTAMP}.json \
  --out csv=reports/progressive-local/phase3_500vu_${TIMESTAMP}.csv

echo ""
echo "✅ Phase 3 completed!"
echo ""

# Wait between phases
echo "⏳ Waiting 3 minutes before next phase..."
sleep 180

# Phase 4: 750 VUs
echo "🔥 Phase 4: Running 750 VU Test (7.5x Base)"
echo "Duration: ~12 minutes"
echo "Target: 750 VUs"
echo ""

k6 run tests/local/progressive-750vu.js \
  --out json=reports/progressive-local/phase4_750vu_${TIMESTAMP}.json \
  --out csv=reports/progressive-local/phase4_750vu_${TIMESTAMP}.csv

echo ""
echo "✅ Phase 4 completed!"
echo ""

# Wait between phases
echo "⏳ Waiting 3 minutes before final phase..."
sleep 180

# Phase 5: 1000 VUs
echo "🔥 Phase 5: Running 1000 VU Test (10x Base)"
echo "Duration: ~16 minutes"
echo "Target: 1000 VUs (Maximum Load)"
echo ""

k6 run tests/local/progressive-1000vu.js \
  --out json=reports/progressive-local/phase5_1000vu_${TIMESTAMP}.json \
  --out csv=reports/progressive-local/phase5_1000vu_${TIMESTAMP}.csv

echo ""
echo "✅ Phase 5 completed!"
echo ""

# Generate summary report
echo "📈 Generating Progressive Test Summary..."

cat > reports/progressive-local/progressive_summary_${TIMESTAMP}.md << EOF
# Progressive Local K6 Test Summary

## Test Run Information
- **Test Date**: $(date)
- **Test Run ID**: $TIMESTAMP
- **Environment**: Local execution (unlimited VUs)
- **Base Configuration**: Using config/base-config.js

## Test Phases Completed

### Phase 1: 100 VUs (Baseline)
- **Target Load**: 100 VUs
- **Multiplier**: 1x base allocation
- **Duration**: ~9 minutes
- **Purpose**: Baseline performance measurement
- **Reports**: 
  - JSON: phase1_100vu_${TIMESTAMP}.json
  - CSV: phase1_100vu_${TIMESTAMP}.csv
  - HTML: summary_*.html

### Phase 2: 250 VUs
- **Target Load**: 250 VUs  
- **Multiplier**: 2.5x base allocation
- **Duration**: ~10 minutes
- **Purpose**: Moderate load increase
- **Reports**: 
  - JSON: phase2_250vu_${TIMESTAMP}.json
  - CSV: phase2_250vu_${TIMESTAMP}.csv
  - HTML: summary_*.html

### Phase 3: 500 VUs
- **Target Load**: 500 VUs
- **Multiplier**: 5x base allocation
- **Duration**: ~10 minutes
- **Purpose**: High load testing
- **Reports**: 
  - JSON: phase3_500vu_${TIMESTAMP}.json
  - CSV: phase3_500vu_${TIMESTAMP}.csv
  - HTML: summary_*.html

### Phase 4: 750 VUs
- **Target Load**: 750 VUs
- **Multiplier**: 7.5x base allocation
- **Duration**: ~12 minutes
- **Purpose**: Stress testing
- **Reports**: 
  - JSON: phase4_750vu_${TIMESTAMP}.json
  - CSV: phase4_750vu_${TIMESTAMP}.csv
  - HTML: summary_*.html

### Phase 5: 1000 VUs
- **Target Load**: 1000 VUs
- **Multiplier**: 10x base allocation
- **Duration**: ~16 minutes
- **Purpose**: Maximum load capacity
- **Reports**: 
  - JSON: phase5_1000vu_${TIMESTAMP}.json
  - CSV: phase5_1000vu_${TIMESTAMP}.csv
  - HTML: summary_*.html

## Total Test Duration
Approximately 75 minutes (including wait times between phases)

## Local Reports
All reports saved to: \`reports/progressive-local/\`

## Performance Analysis Commands

### Extract Key Metrics
\`\`\`bash
# Compare response times across phases
for file in reports/progressive-local/phase*_${TIMESTAMP}.json; do
    echo "File: \$file"
    echo "95th percentile: \$(cat \$file | jq '.metrics.http_req_duration.values."p(95)"')"
    echo "Error rate: \$(cat \$file | jq '.metrics.http_req_failed.values.rate')"
    echo "Total requests: \$(cat \$file | jq '.metrics.http_reqs.values.count')"
    echo "---"
done

# Generate comparison CSV
echo "Phase,VUs,P95_ResponseTime,ErrorRate,TotalRequests" > phase_comparison_${TIMESTAMP}.csv
for i in {1..5}; do
    file="reports/progressive-local/phase\${i}_*_${TIMESTAMP}.json"
    if [ -f \$file ]; then
        p95=\$(cat \$file | jq -r '.metrics.http_req_duration.values."p(95)"')
        error=\$(cat \$file | jq -r '.metrics.http_req_failed.values.rate')
        requests=\$(cat \$file | jq -r '.metrics.http_reqs.values.count')
        vus=\$(echo "100 250 500 750 1000" | cut -d' ' -f\$i)
        echo "\$i,\$vus,\$p95,\$error,\$requests" >> phase_comparison_${TIMESTAMP}.csv
    fi
done
\`\`\`

## Next Steps
1. Review HTML reports for visual analysis
2. Compare JSON data for detailed metrics
3. Analyze CSV files for trends
4. Identify performance degradation points
5. Determine optimal load capacity
6. Plan infrastructure scaling if needed

## Performance Benchmarks
- **Excellent**: Error rate < 5%, P95 < 3s
- **Good**: Error rate < 10%, P95 < 5s
- **Acceptable**: Error rate < 20%, P95 < 10s
- **Needs Attention**: Error rate > 20% or P95 > 10s
EOF

echo "📋 Summary report generated: reports/progressive-local/progressive_summary_${TIMESTAMP}.md"
echo ""

# Quick analysis if jq is available
if command -v jq &> /dev/null; then
    echo "📈 Quick Performance Analysis:"
    echo ""
    
    for i in {1..5}; do
        VUS=$(echo "100 250 500 750 1000" | cut -d' ' -f$i)
        JSON_FILE="reports/progressive-local/phase${i}_*_${TIMESTAMP}.json"
        
        if ls $JSON_FILE 1> /dev/null 2>&1; then
            FILE=$(ls $JSON_FILE | head -1)
            P95=$(cat $FILE | jq -r '.metrics.http_req_duration.values."p(95)" // "N/A"')
            ERROR_RATE=$(cat $FILE | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')
            TOTAL_REQS=$(cat $FILE | jq -r '.metrics.http_reqs.values.count // "N/A"')
            
            echo "   Phase $i ($VUS VUs):"
            echo "     • 95th Percentile: ${P95} ms"
            echo "     • Error Rate: ${ERROR_RATE}%"
            echo "     • Total Requests: ${TOTAL_REQS}"
            echo ""
        fi
    done
else
    echo "💡 Install 'jq' for detailed metrics analysis"
fi

echo "🎉 All progressive local tests completed successfully!"
echo ""
echo "📊 Results Available:"
echo "   • HTML Reports: reports/progressive-local/summary_*.html"
echo "   • JSON Data: reports/progressive-local/phase*_${TIMESTAMP}.json"
echo "   • CSV Data: reports/progressive-local/phase*_${TIMESTAMP}.csv"
echo "   • Summary Report: reports/progressive-local/progressive_summary_${TIMESTAMP}.md"
echo ""
echo "📈 Performance Analysis:"
echo "   • Compare response times across all phases"
echo "   • Monitor error rates at each load level"
echo "   • Identify breaking points and bottlenecks"
echo "   • Use data for capacity planning"
echo ""
echo "💡 Next Steps:"
echo "   1. Review HTML reports for visual insights"
echo "   2. Analyze JSON reports for specific metrics"
echo "   3. Compare performance across phases"
echo "   4. Document performance characteristics"
echo "   5. Plan optimization strategies"