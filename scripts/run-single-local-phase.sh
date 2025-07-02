#!/bin/bash

# Single Phase Local K6 Test Runner
# Usage: ./run-single-local-phase.sh [phase_number]
# Example: ./run-single-local-phase.sh 1

PHASE=${1:-1}

echo "🚀 Running Single Local K6 Test - Phase $PHASE"
echo "=============================================="
echo "🏠 Running locally with unlimited VUs!"
echo ""

# Create reports directory
mkdir -p reports/progressive-local

# Get timestamp
TIMESTAMP=$(date +%Y%m%d_%H%M%S)

case $PHASE in
    1)
        echo "🔥 Running Phase 1: 100 VU Test (Baseline)"
        k6 run tests/local/progressive-100vu.js \
          --out json=reports/progressive-local/phase1_100vu_${TIMESTAMP}.json \
          --out csv=reports/progressive-local/phase1_100vu_${TIMESTAMP}.csv
        ;;
    2)
        echo "🔥 Running Phase 2: 250 VU Test (2.5x Base)"
        k6 run tests/local/progressive-250vu.js \
          --out json=reports/progressive-local/phase2_250vu_${TIMESTAMP}.json \
          --out csv=reports/progressive-local/phase2_250vu_${TIMESTAMP}.csv
        ;;
    3)
        echo "🔥 Running Phase 3: 500 VU Test (5x Base)"
        k6 run tests/local/progressive-500vu.js \
          --out json=reports/progressive-local/phase3_500vu_${TIMESTAMP}.json \
          --out csv=reports/progressive-local/phase3_500vu_${TIMESTAMP}.csv
        ;;
    4)
        echo "🔥 Running Phase 4: 750 VU Test (7.5x Base)"
        k6 run tests/local/progressive-750vu.js \
          --out json=reports/progressive-local/phase4_750vu_${TIMESTAMP}.json \
          --out csv=reports/progressive-local/phase4_750vu_${TIMESTAMP}.csv
        ;;
    5)
        echo "🔥 Running Phase 5: 1000 VU Test (10x Base)"
        k6 run tests/local/progressive-1000vu.js \
          --out json=reports/progressive-local/phase5_1000vu_${TIMESTAMP}.json \
          --out csv=reports/progressive-local/phase5_1000vu_${TIMESTAMP}.csv
        ;;
    *)
        echo "❌ Invalid phase number. Use 1-5."
        exit 1
        ;;
esac

echo ""
echo "✅ Phase $PHASE completed!"
echo "📁 Local reports: reports/progressive-local/"

# Quick analysis if jq is available
if command -v jq &> /dev/null; then
    JSON_FILE="reports/progressive-local/phase${PHASE}_*_${TIMESTAMP}.json"
    if ls $JSON_FILE 1> /dev/null 2>&1; then
        FILE=$(ls $JSON_FILE | head -1)
        echo ""
        echo "📈 Quick Analysis:"
        echo "   • Total Requests: $(cat $FILE | jq -r '.metrics.http_reqs.values.count // "N/A"')"
        echo "   • Average Response Time: $(cat $FILE | jq -r '.metrics.http_req_duration.values.avg // "N/A"') ms"
        echo "   • 95th Percentile: $(cat $FILE | jq -r '.metrics.http_req_duration.values."p(95)" // "N/A"') ms"
        echo "   • Error Rate: $(cat $FILE | jq -r '(.metrics.http_req_failed.values.rate // 0) * 100')%"
        echo "   • Request Rate: $(cat $FILE | jq -r '.metrics.http_reqs.values.rate // "N/A"') req/s"
    fi
fi