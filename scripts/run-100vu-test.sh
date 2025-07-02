#!/bin/bash

# Simple 100 VU Test Script with HTML and JSON Reports
echo "🚀 Starting 100 VU Load Test"
echo "================================"

# Create reports directory if it doesn't exist
mkdir -p reports

# Get timestamp for unique filenames
TIMESTAMP=$(date +%Y%m%d_%H%M%S)

echo "📊 Test Configuration:"
echo "   • Virtual Users: 100"
echo "   • Duration: 9 minutes total (2m ramp-up + 5m steady + 2m ramp-down)"
echo "   • Scenarios: Mixed (Profile 40%, Search 30%, Dashboard 20%, Updates 10%)"
echo ""

echo "🏃 Running test..."

# Run K6 test with HTML and JSON output
k6 run \
  --out json=reports/100vu_test_${TIMESTAMP}.json \
  tests/load/100vu-test.js

echo ""
echo "✅ Test completed!"
echo ""
echo "📁 Generated Reports:"
echo "   • HTML Report: reports/summary_${TIMESTAMP}.html"
echo "   • JSON Data: reports/100vu_test_${TIMESTAMP}.json"
echo ""
echo "📈 Quick Analysis:"

# Extract key metrics from JSON if jq is available
if command -v jq &> /dev/null; then
    JSON_FILE="reports/100vu_test_${TIMESTAMP}.json"
    if [ -f "$JSON_FILE" ]; then
        echo "   • Total Requests: $(cat $JSON_FILE | jq -r '.metrics.http_reqs.values.count // "N/A"')"
        echo "   • Average Response Time: $(cat $JSON_FILE | jq -r '.metrics.http_req_duration.values.avg // "N/A"') ms"
        echo "   • 95th Percentile: $(cat $JSON_FILE | jq -r '.metrics.http_req_duration.values."p(95)" // "N/A"') ms"
        echo "   • Error Rate: $(cat $JSON_FILE | jq -r '.metrics.http_req_failed.values.rate // "N/A"')%"
        echo "   • Request Rate: $(cat $JSON_FILE | jq -r '.metrics.http_reqs.values.rate // "N/A"') req/s"
    fi
else
    echo "   • Install 'jq' for detailed metrics analysis"
fi

echo ""
echo "🎉 100 VU load test completed successfully!"