#!/bin/bash

# Progressive K6 Cloud Testing Script
# Runs tests with increasing VUs: 100 → 250 → 500 → 750 → 1000

echo "🚀 Starting Progressive K6 Cloud Testing"
echo "========================================"

# K6 Cloud token
K6_CLOUD_TOKEN="b73226fffbdf4a506f228f5c622faca5c2ad3a870265d643a2e531064b17424e"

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

# Get timestamp for this test run
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
echo "📊 Test Run ID: $TIMESTAMP"
echo ""

# Phase 1: 100 VUs
echo "🔥 Phase 1: Running 100 VU Test (Baseline)"
echo "Duration: ~9 minutes"
echo "Target: 100 VUs using base-config.js allocation"
echo ""

k6 cloud tests/cloud/progressive-100vu.js \
  --out json=reports/progressive-cloud/phase1_100vu_${TIMESTAMP}.json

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

k6 cloud tests/cloud/progressive-250vu.js \
  --out json=reports/progressive-cloud/phase2_250vu_${TIMESTAMP}.json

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

k6 cloud tests/cloud/progressive-500vu.js \
  --out json=reports/progressive-cloud/phase3_500vu_${TIMESTAMP}.json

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

k6 cloud tests/cloud/progressive-750vu.js \
  --out json=reports/progressive-cloud/phase4_750vu_${TIMESTAMP}.json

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

k6 cloud tests/cloud/progressive-1000vu.js \
  --out json=reports/progressive-cloud/phase5_1000vu_${TIMESTAMP}.json

echo ""
echo "✅ Phase 5 completed!"
echo ""

# Generate summary report
echo "📈 Generating Progressive Test Summary..."

cat > reports/progressive-cloud/progressive_summary_${TIMESTAMP}.md << EOF
# Progressive K6 Cloud Test Summary

## Test Run Information
- **Test Date**: $(date)
- **Test Run ID**: $TIMESTAMP
- **K6 Cloud Token**: ${K6_CLOUD_TOKEN:0:8}...${K6_CLOUD_TOKEN: -8}

## Test Phases Completed

### Phase 1: 100 VUs (Baseline)
- **Target Load**: 100 VUs
- **Multiplier**: 1x base allocation
- **Duration**: ~9 minutes
- **Purpose**: Baseline performance measurement
- **Report**: phase1_100vu_${TIMESTAMP}.json

### Phase 2: 250 VUs
- **Target Load**: 250 VUs  
- **Multiplier**: 2.5x base allocation
- **Duration**: ~10 minutes
- **Purpose**: Moderate load increase
- **Report**: phase2_250vu_${TIMESTAMP}.json

### Phase 3: 500 VUs
- **Target Load**: 500 VUs
- **Multiplier**: 5x base allocation
- **Duration**: ~10 minutes
- **Purpose**: High load testing
- **Report**: phase3_500vu_${TIMESTAMP}.json

### Phase 4: 750 VUs
- **Target Load**: 750 VUs
- **Multiplier**: 7.5x base allocation
- **Duration**: ~12 minutes
- **Purpose**: Stress testing
- **Report**: phase4_750vu_${TIMESTAMP}.json

### Phase 5: 1000 VUs
- **Target Load**: 1000 VUs
- **Multiplier**: 10x base allocation
- **Duration**: ~16 minutes
- **Purpose**: Maximum load capacity
- **Report**: phase5_1000vu_${TIMESTAMP}.json

## Total Test Duration
Approximately 75 minutes (including wait times between phases)

## K6 Cloud Dashboard
View detailed results at: https://app.k6.io/

## Local Reports
All JSON reports saved to: \`reports/progressive-cloud/\`

## Next Steps
1. Review K6 Cloud dashboard for detailed analysis
2. Compare performance metrics across all phases
3. Identify performance degradation points
4. Determine optimal load capacity
5. Plan infrastructure scaling if needed
EOF

echo "📋 Summary report generated: reports/progressive-cloud/progressive_summary_${TIMESTAMP}.md"
echo ""
echo "🎉 All progressive cloud tests completed successfully!"
echo ""
echo "📊 Results Available:"
echo "   • K6 Cloud Dashboard: https://app.k6.io/"
echo "   • Local JSON Reports: reports/progressive-cloud/"
echo "   • Summary Report: reports/progressive-cloud/progressive_summary_${TIMESTAMP}.md"
echo ""
echo "📈 Performance Analysis:"
echo "   • Compare response times across all phases"
echo "   • Monitor error rates at each load level"
echo "   • Identify breaking points and bottlenecks"
echo "   • Use data for capacity planning"
echo ""
echo "💡 Next Steps:"
echo "   1. Review cloud dashboard for detailed insights"
echo "   2. Analyze JSON reports for specific metrics"
echo "   3. Document performance characteristics"
echo "   4. Plan optimization strategies"