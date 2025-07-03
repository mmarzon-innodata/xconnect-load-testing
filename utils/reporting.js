import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";
import { textSummary } from "https://jslib.k6.io/k6-summary/0.0.1/index.js";
import { getTimestamp } from './metrics.js';

// Export function to generate report
export function handleSummary(data) {
    const timestamp = getTimestamp();
    
    // Ensure reports directory exists
    const fs = require('fs');
    const path = require('path');
    const reportsDir = 'reports';
    
    try {
        if (!fs.existsSync(reportsDir)) {
            fs.mkdirSync(reportsDir, { recursive: true });
        }
    } catch (error) {
        console.warn('Could not create reports directory, using current directory');
    }
    
    return {
        [`reports/summary_${timestamp}.html`]: htmlReport(data),
        stdout: textSummary(data, { indent: " ", enableColors: true }),
    };
}