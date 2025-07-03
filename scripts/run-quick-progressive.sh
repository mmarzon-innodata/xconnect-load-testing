#!/bin/bash

# Quick Progressive Test - Shorter durations for faster testing
# Useful for development and quick validation

echo "⚡ Running Quick Progressive Tests (Shorter Duration)"
echo "===================================================="
echo "🏠 Fast local testing with reduced durations!"
echo ""

# Phase 1: 100 VUs (Quick)
echo "🔥 Quick Phase 1: 100 VUs (3 minutes total)"
k6 run --stage 30s:100,2m:100,30s:0 tests/local/progressive-100vu.js

echo ""
echo "✅ Quick Phase 1 completed!"
echo ""

# Phase 2: 250 VUs (Quick)
echo "🔥 Quick Phase 2: 250 VUs (4 minutes total)"
k6 run --stage 1m:250,2m:250,1m:0 tests/local/progressive-250vu.js

echo ""
echo "✅ Quick Phase 2 completed!"
echo ""

# Phase 3: 500 VUs (Quick)
echo "🔥 Quick Phase 3: 500 VUs (5 minutes total)"
k6 run --stage 1m:500,3m:500,1m:0 tests/local/progressive-500vu.js

echo ""
echo "✅ Quick Phase 3 completed!"
echo ""

echo "⚡ Quick progressive tests completed!"
echo "📊 Check HTML reports for results"
echo "⏱️  Total time: ~12 minutes (vs ~75 minutes for full tests)"