#!/bin/bash

# Single Phase K6 Cloud Test Runner
# Usage: ./run-single-cloud-phase.sh [phase_number]
# Example: ./run-single-cloud-phase.sh 1

PHASE=${1:-1}
K6_CLOUD_TOKEN="b73226fffbdf4a506f228f5c622faca5c2ad3a870265d643a2e531064b17424e"

echo "🚀 Running Single K6 Cloud Test - Phase $PHASE"
echo "=============================================="

# Login to K6 Cloud
echo "🔐 Logging into K6 Cloud..."
k6 cloud login --token $K6_CLOUD_TOKEN

if [ $? -ne 0 ]; then
    echo "❌ Failed to login to K6 Cloud. Please check your token."
    exit 1
fi

echo "✅ Successfully logged into K6 Cloud"
echo ""

# Create reports directory
mkdir -p reports/progressive-cloud

# Get timestamp
TIMESTAMP=$(date +%Y%m%d_%H%M%S)

case $PHASE in
    1)
        echo "🔥 Running Phase 1: 100 VU Test (Baseline)"
        k6 cloud tests/cloud/progressive-100vu.js \
          --out json=reports/progressive-cloud/phase1_100vu_${TIMESTAMP}.json
        ;;
    2)
        echo "🔥 Running Phase 2: 250 VU Test (2.5x Base)"
        k6 cloud tests/cloud/progressive-250vu.js \
          --out json=reports/progressive-cloud/phase2_250vu_${TIMESTAMP}.json
        ;;
    3)
        echo "🔥 Running Phase 3: 500 VU Test (5x Base)"
        k6 cloud tests/cloud/progressive-500vu.js \
          --out json=reports/progressive-cloud/phase3_500vu_${TIMESTAMP}.json
        ;;
    4)
        echo "🔥 Running Phase 4: 750 VU Test (7.5x Base)"
        k6 cloud tests/cloud/progressive-750vu.js \
          --out json=reports/progressive-cloud/phase4_750vu_${TIMESTAMP}.json
        ;;
    5)
        echo "🔥 Running Phase 5: 1000 VU Test (10x Base)"
        k6 cloud tests/cloud/progressive-1000vu.js \
          --out json=reports/progressive-cloud/phase5_1000vu_${TIMESTAMP}.json
        ;;
    *)
        echo "❌ Invalid phase number. Use 1-5."
        exit 1
        ;;
esac

echo ""
echo "✅ Phase $PHASE completed!"
echo "📊 View results at: https://app.k6.io/"
echo "📁 Local report: reports/progressive-cloud/"