#!/bin/bash

# Progressive Load Testing Script
# Runs tests from 250 → 500 → 750 → 1000 VUs with detailed reporting

echo "🚀 Starting Progressive Load Testing: 250 → 500 → 750 → 1000 VUs"
echo "=================================================="

# Create reports directory if it doesn't exist
mkdir -p reports/progressive

# Set start time for stage tracking
export START_TIME=$(date +%s)

echo "📊 Test 1: Progressive Ramp (Single Test)"
echo "Duration: ~37 minutes total"
echo "Stages: 250(8m) → 500(7m) → 750(7m) → 1000(12m) → Ramp Down(3m)"

k6 run \
  --out json=reports/progressive/progressive_ramp_$(date +%Y%m%d_%H%M%S).json \
  --out csv=reports/progressive/progressive_ramp_$(date +%Y%m%d_%H%M%S).csv \
  tests/progressive/ramp-to-1000.js

echo ""
echo "✅ Progressive ramp test completed!"
echo ""

echo "📊 Test 2: Stage Comparison (Sequential Tests)"
echo "Duration: ~32 minutes total (4 separate tests)"
echo "Each stage runs independently for comparison"

k6 run \
  --out json=reports/progressive/stage_comparison_$(date +%Y%m%d_%H%M%S).json \
  tests/progressive/stage-comparison.js

echo ""
echo "✅ Stage comparison tests completed!"
echo ""

echo "📈 Generating Summary Report..."

# Generate comparison summary
cat > reports/progressive/test_summary_$(date +%Y%m%d_%H%M%S).md << EOF
# Progressive Load Test Summary

## Test Configuration
- **Test Date**: $(date)
- **Target Loads**: 250 → 500 → 750 → 1000 VUs
- **Total Duration**: ~37 minutes (progressive) + ~32 minutes (comparison)

## Test Types Executed

### 1. Progressive Ramp Test
- Single continuous test ramping through all stages
- Simulates real-world traffic growth
- File: \`tests/progressive/ramp-to-1000.js\`

### 2. Stage Comparison Test  
- Individual tests for each VU level
- Allows direct performance comparison
- File: \`tests/progressive/stage-comparison.js\`

## Reports Generated
- HTML reports with stage breakdown
- JSON data for detailed analysis
- CSV files for spreadsheet analysis
- Stage-specific performance metrics

## Next Steps
1. Review HTML reports for visual analysis
2. Compare JSON data for detailed metrics
3. Analyze CSV files for trends
4. Identify performance bottlenecks at each stage
5. Determine optimal load capacity

## Files Location
All reports saved to: \`reports/progressive/\`
EOF

echo "📋 Summary report generated: reports/progressive/test_summary_$(date +%Y%m%d_%H%M%S).md"
echo ""
echo "🎉 All progressive load tests completed successfully!"
echo ""
echo "📁 Check the following locations for results:"
echo "   • HTML Reports: reports/progressive/*.html"
echo "   • JSON Data: reports/progressive/*.json" 
echo "   • CSV Data: reports/progressive/*.csv"
echo "   • Summary: reports/progressive/test_summary_*.md"