#!/bin/bash

# Normal 100 VU Test Script using Base Config with HTML and JSON Reports
echo "🚀 Starting Normal 100 VU Load Test (Base Config)"
echo "=================================================="

# Create reports directory if it doesn't exist
mkdir -p reports

# Get timestamp for unique filenames
TIMESTAMP=$(date +%Y%m%d_%H%M%S)

echo "📊 Test Configuration:"
echo "   • Virtual Users: 100"
echo "   • Duration: 9 minutes total (2m ramp-up + 5m steady + 2m ramp-down)"
echo "   • Base URL: Using config/base-config.js"
echo "   • User ID: Using config/base-config.js"
echo "   • Session: Using config/base-config.js"
echo "   • Scenarios: Mixed (Profile 40%, Search 30%, Dashboard 20%, Updates 10%)"
echo ""

echo "🏃 Running test with base configuration..."

# Run K6 test with HTML and JSON output
k6 run \
  --out json=reports/normal_100vu_${TIMESTAMP}.json \
  tests/load/normal-100vu.js

echo ""
echo "✅ Test completed!"
echo ""
echo "📁 Generated Reports:"
echo "   • HTML Report: reports/summary_${TIMESTAMP}.html"
echo "   • JSON Data: reports/normal_100vu_${TIMESTAMP}.json"
echo ""
echo "📈 Quick Analysis:"

# Extract key metrics from JSON if jq is available
if command -v jq &> /dev/null; then
    JSON_FILE="reports/normal_100vu_${TIMESTAMP}.json"
    if [ -f "$JSON_FILE" ]; then
        echo "   • Total Requests: $(cat $JSON_FILE | jq -r '.metrics.http_reqs.values.count // "N/A"')"
        echo "   • Average Response Time: $(cat $JSON_FILE | jq -r '.metrics.http_req_duration.values.avg // "N/A"') ms"
        echo "   • 95th Percentile: $(cat $JSON_FILE | jq -r '.metrics.http_req_duration.values."p(95)" // "N/A"') ms"
        echo "   • Error Rate: $(cat $JSON_FILE | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
        echo "   • Request Rate: $(cat $JSON_FILE | jq -r '.metrics.http_reqs.values.rate // "N/A"') req/s"
        
        # Performance assessment
        ERROR_RATE=$(cat $JSON_FILE | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')
        P95_TIME=$(cat $JSON_FILE | jq -r '.metrics.http_req_duration.values."p(95)" // 0')
        
        echo ""
        echo "📊 Performance Assessment:"
        if (( $(echo "$ERROR_RATE < 5" | bc -l) )) && (( $(echo "$P95_TIME < 3000" | bc -l) )); then
            echo "   ✅ Excellent: Low error rate and fast response times"
        elif (( $(echo "$ERROR_RATE < 10" | bc -l) )) && (( $(echo "$P95_TIME < 5000" | bc -l) )); then
            echo "   ⚠️  Good: Acceptable performance with room for improvement"
        else
            echo "   ❌ Needs Attention: High error rate or slow response times"
        fi
    fi
else
    echo "   • Install 'jq' for detailed metrics analysis"
fi

echo ""
echo "🎉 Normal 100 VU load test completed successfully!"
echo ""
echo "💡 Next Steps:"
echo "   • Review HTML report for visual analysis"
echo "   • Check JSON data for detailed metrics"
echo "   • Compare with previous test results"
echo "   • Consider progressive load testing if performance is good"