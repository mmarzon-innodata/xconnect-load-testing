#!/bin/bash

# Test Data Validation Script
echo "🔍 Validating Test Data Setup"
echo "============================="

# Check if data files exist
echo "📁 Checking data files..."

if [ -f "data/search_terms.csv" ]; then
    echo "✅ search_terms.csv found"
    echo "   Content preview:"
    head -3 data/search_terms.csv | sed 's/^/   /'
    echo "   Total lines: $(wc -l < data/search_terms.csv)"
else
    echo "❌ search_terms.csv not found in data/ directory"
fi

echo ""

if [ -f "data/jobs.csv" ]; then
    echo "✅ jobs.csv found"
    echo "   Content preview:"
    head -3 data/jobs.csv | sed 's/^/   /'
    echo "   Total lines: $(wc -l < data/jobs.csv)"
else
    echo "❌ jobs.csv not found in data/ directory"
fi

echo ""

# Check for upload files
echo "📁 Checking upload files..."

UPLOAD_DIRS=("data/uploads" "uploads" "C:/Users/J3D/jmeter/synergy_freelancer/uploads")

for dir in "${UPLOAD_DIRS[@]}"; do
    if [ -d "$dir" ]; then
        echo "✅ Upload directory found: $dir"
        if [ -f "$dir/Glowing Violet Prism_simple_compose.png" ]; then
            echo "   ✅ Photo file found"
        else
            echo "   ❌ Photo file not found"
        fi
        
        if [ -f "$dir/[Marvin_Marzon] CV 2025.pdf" ]; then
            echo "   ✅ Document file found"
        else
            echo "   ❌ Document file not found"
        fi
    else
        echo "⚠️  Upload directory not found: $dir"
    fi
done

echo ""

# Run data validation test
echo "🧪 Running data validation test..."
k6 run tests/smoke/data-validation.js

echo ""
echo "✅ Data validation completed!"
echo ""
echo "💡 Next steps:"
echo "   1. If files are missing, place them in the data/ directory"
echo "   2. Run progressive tests with: ./scripts/run-progressive-local-tests.sh"
echo "   3. Or run cloud tests with: ./scripts/run-progressive-cloud-tests.sh"