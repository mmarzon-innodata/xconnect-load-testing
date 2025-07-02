#!/bin/bash

# Run K6 test with local Grafana monitoring and cloud reporting
echo "🚀 Running K6 Test with Grafana Local + Cloud Reporting"
echo "========================================================"

# Check if .env file exists
if [ ! -f docker/.env ]; then
    echo "❌ Environment file not found. Please run setup-grafana-stack.sh first."
    exit 1
fi

# Load environment variables
source docker/.env

# Check if cloud credentials are set
if [ -z "$K6_CLOUD_TOKEN" ] || [ -z "$K6_CLOUD_PROJECT_ID" ]; then
    echo "⚠️  K6 Cloud credentials not set. Test will run with local monitoring only."
    echo "   To enable cloud reporting, set K6_CLOUD_TOKEN and K6_CLOUD_PROJECT_ID in docker/.env"
    CLOUD_OUTPUT=""
else
    echo "☁️  K6 Cloud credentials found. Enabling cloud reporting."
    CLOUD_OUTPUT="--out cloud"
fi

# Create reports directory
mkdir -p reports

# Get timestamp for unique filenames
TIMESTAMP=$(date +%Y%m%d_%H%M%S)

echo ""
echo "📊 Test Configuration:"
echo "   • Virtual Users: 100"
echo "   • Duration: 9 minutes"
echo "   • Local Monitoring: InfluxDB + Grafana"
echo "   • Cloud Reporting: $([ -n "$CLOUD_OUTPUT" ] && echo "Enabled" || echo "Disabled")"
echo "   • JSON Report: reports/grafana_cloud_${TIMESTAMP}.json"
echo ""

echo "🏃 Starting test..."
echo "   • Monitor real-time: http://localhost:3000/d/k6-performance/k6-performance-dashboard"
echo "   • Cloud results: $([ -n "$CLOUD_OUTPUT" ] && echo "https://app.k6.io/" || echo "N/A")"
echo ""

# Run K6 test with multiple outputs
k6 run \
  --out influxdb=http://localhost:8086/k6 \
  $CLOUD_OUTPUT \
  --out json=reports/grafana_cloud_${TIMESTAMP}.json \
  tests/load/grafana-cloud-100vu.js

echo ""
echo "✅ Test completed!"
echo ""
echo "📁 Results Available:"
echo "   • Local Grafana: http://localhost:3000/d/k6-performance/k6-performance-dashboard"
echo "   • HTML Report: reports/summary_${TIMESTAMP}.html"
echo "   • JSON Data: reports/grafana_cloud_${TIMESTAMP}.json"
if [ -n "$CLOUD_OUTPUT" ]; then
    echo "   • Cloud Dashboard: https://app.k6.io/"
fi
echo ""

# Quick analysis if jq is available
if command -v jq &> /dev/null; then
    JSON_FILE="reports/grafana_cloud_${TIMESTAMP}.json"
    if [ -f "$JSON_FILE" ]; then
        echo "📈 Quick Analysis:"
        echo "   • Total Requests: $(cat $JSON_FILE | jq -r '.metrics.http_reqs.values.count // "N/A"')"
        echo "   • Average Response Time: $(cat $JSON_FILE | jq -r '.metrics.http_req_duration.values.avg // "N/A"') ms"
        echo "   • 95th Percentile: $(cat $JSON_FILE | jq -r '.metrics.http_req_duration.values."p(95)" // "N/A"') ms"
        echo "   • Error Rate: $(cat $JSON_FILE | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
        echo "   • Request Rate: $(cat $JSON_FILE | jq -r '.metrics.http_reqs.values.rate // "N/A"') req/s"
    fi
fi

echo ""
echo "🎉 Test completed successfully!"
echo ""
echo "💡 Next Steps:"
echo "   • Review real-time metrics in Grafana"
echo "   • Check cloud dashboard for detailed analysis"
echo "   • Compare results with previous runs"
echo "   • Scale up to progressive load testing if performance is good"