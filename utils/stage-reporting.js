import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";
import { textSummary } from "https://jslib.k6.io/k6-summary/0.0.1/index.js";
import { getTimestamp } from './metrics.js';

// Enhanced reporting with stage breakdown
export function handleProgressiveLoadSummary(data) {
    const timestamp = getTimestamp();
    
    // Extract stage-specific metrics
    const stageData = {
        stage250: data.metrics.stage_250_requests?.values?.count || 0,
        stage500: data.metrics.stage_500_requests?.values?.count || 0,
        stage750: data.metrics.stage_750_requests?.values?.count || 0,
        stage1000: data.metrics.stage_1000_requests?.values?.count || 0,
    };
    
    // Calculate stage performance
    const stagePerformance = calculateStagePerformance(data);
    
    // Generate detailed HTML report
    const detailedHtmlReport = generateDetailedStageReport(data, stageData, stagePerformance);
    
    // Generate stage summary
    const stageSummary = generateStageSummary(stageData, stagePerformance);
    
    return {
        [`reports/progressive_load_${timestamp}.html`]: detailedHtmlReport,
        [`reports/stage_summary_${timestamp}.json`]: JSON.stringify({
            timestamp: timestamp,
            stages: stageData,
            performance: stagePerformance,
            summary: data
        }, null, 2),
        [`reports/stage_breakdown_${timestamp}.txt`]: stageSummary,
        stdout: textSummary(data, { indent: " ", enableColors: true }) + "\n\n" + stageSummary,
    };
}

function calculateStagePerformance(data) {
    const httpDuration = data.metrics.http_req_duration?.values || {};
    const httpFailed = data.metrics.http_req_failed?.values || {};
    const httpReqs = data.metrics.http_reqs?.values || {};
    
    return {
        avgResponseTime: httpDuration.avg || 0,
        p95ResponseTime: httpDuration['p(95)'] || 0,
        p99ResponseTime: httpDuration['p(99)'] || 0,
        maxResponseTime: httpDuration.max || 0,
        errorRate: httpFailed.rate || 0,
        totalRequests: httpReqs.count || 0,
        requestRate: httpReqs.rate || 0
    };
}

function generateStageSummary(stageData, performance) {
    return `
╔══════════════════════════════════════════════════════════════╗
║                    PROGRESSIVE LOAD TEST SUMMARY             ║
╠══════════════════════════════════════════════════════════════╣
║ Stage Breakdown:                                             ║
║   Stage 1 (250 VUs):  ${String(stageData.stage250).padStart(8)} requests ║
║   Stage 2 (500 VUs):  ${String(stageData.stage500).padStart(8)} requests ║
║   Stage 3 (750 VUs):  ${String(stageData.stage750).padStart(8)} requests ║
║   Stage 4 (1000 VUs): ${String(stageData.stage1000).padStart(8)} requests ║
║                                                              ║
║ Overall Performance:                                         ║
║   Total Requests:     ${String(performance.totalRequests).padStart(8)}           ║
║   Request Rate:       ${String(performance.requestRate.toFixed(2)).padStart(8)} req/s     ║
║   Avg Response Time:  ${String(performance.avgResponseTime.toFixed(2)).padStart(8)} ms       ║
║   95th Percentile:    ${String(performance.p95ResponseTime.toFixed(2)).padStart(8)} ms       ║
║   99th Percentile:    ${String(performance.p99ResponseTime.toFixed(2)).padStart(8)} ms       ║
║   Max Response Time:  ${String(performance.maxResponseTime.toFixed(2)).padStart(8)} ms       ║
║   Error Rate:         ${String((performance.errorRate * 100).toFixed(2)).padStart(8)}%        ║
╚══════════════════════════════════════════════════════════════╝

Stage Analysis:
• Stage 1 (250 VUs): Baseline performance measurement
• Stage 2 (500 VUs): 2x load increase - ${stageData.stage500 > stageData.stage250 ? 'PASSED' : 'NEEDS REVIEW'}
• Stage 3 (750 VUs): 3x load increase - ${stageData.stage750 > 0 ? 'COMPLETED' : 'NOT REACHED'}
• Stage 4 (1000 VUs): 4x load increase - ${stageData.stage1000 > 0 ? 'COMPLETED' : 'NOT REACHED'}

Performance Trend:
${performance.errorRate < 0.05 ? '✅ Excellent: Error rate < 5%' : 
  performance.errorRate < 0.1 ? '⚠️  Good: Error rate < 10%' : 
  performance.errorRate < 0.2 ? '⚠️  Acceptable: Error rate < 20%' : 
  '❌ Poor: Error rate > 20%'}

${performance.p95ResponseTime < 2000 ? '✅ Excellent: 95th percentile < 2s' :
  performance.p95ResponseTime < 5000 ? '⚠️  Good: 95th percentile < 5s' :
  performance.p95ResponseTime < 10000 ? '⚠️  Acceptable: 95th percentile < 10s' :
  '❌ Poor: 95th percentile > 10s'}
`;
}

function generateDetailedStageReport(data, stageData, performance) {
    const baseHtml = htmlReport(data);
    
    // Inject stage-specific data into the HTML report
    const stageSection = `
    <div class="stage-breakdown" style="margin: 20px 0; padding: 20px; border: 1px solid #ddd; border-radius: 5px;">
        <h3>Progressive Load Test - Stage Breakdown</h3>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px;">
            <div class="stage-card" style="padding: 15px; background: #f8f9fa; border-radius: 5px;">
                <h4>Stage 1: 250 VUs</h4>
                <p><strong>Requests:</strong> ${stageData.stage250}</p>
                <p><strong>Duration:</strong> 8 minutes</p>
                <p><strong>Purpose:</strong> Baseline</p>
            </div>
            <div class="stage-card" style="padding: 15px; background: #e3f2fd; border-radius: 5px;">
                <h4>Stage 2: 500 VUs</h4>
                <p><strong>Requests:</strong> ${stageData.stage500}</p>
                <p><strong>Duration:</strong> 7 minutes</p>
                <p><strong>Purpose:</strong> 2x Load</p>
            </div>
            <div class="stage-card" style="padding: 15px; background: #fff3e0; border-radius: 5px;">
                <h4>Stage 3: 750 VUs</h4>
                <p><strong>Requests:</strong> ${stageData.stage750}</p>
                <p><strong>Duration:</strong> 7 minutes</p>
                <p><strong>Purpose:</strong> 3x Load</p>
            </div>
            <div class="stage-card" style="padding: 15px; background: #ffebee; border-radius: 5px;">
                <h4>Stage 4: 1000 VUs</h4>
                <p><strong>Requests:</strong> ${stageData.stage1000}</p>
                <p><strong>Duration:</strong> 12 minutes</p>
                <p><strong>Purpose:</strong> Maximum Load</p>
            </div>
        </div>
        
        <div style="margin-top: 20px;">
            <h4>Performance Summary</h4>
            <table style="width: 100%; border-collapse: collapse;">
                <tr style="background: #f5f5f5;">
                    <th style="padding: 8px; border: 1px solid #ddd;">Metric</th>
                    <th style="padding: 8px; border: 1px solid #ddd;">Value</th>
                    <th style="padding: 8px; border: 1px solid #ddd;">Status</th>
                </tr>
                <tr>
                    <td style="padding: 8px; border: 1px solid #ddd;">Total Requests</td>
                    <td style="padding: 8px; border: 1px solid #ddd;">${performance.totalRequests}</td>
                    <td style="padding: 8px; border: 1px solid #ddd;">✅</td>
                </tr>
                <tr>
                    <td style="padding: 8px; border: 1px solid #ddd;">Request Rate</td>
                    <td style="padding: 8px; border: 1px solid #ddd;">${performance.requestRate.toFixed(2)} req/s</td>
                    <td style="padding: 8px; border: 1px solid #ddd;">✅</td>
                </tr>
                <tr>
                    <td style="padding: 8px; border: 1px solid #ddd;">95th Percentile</td>
                    <td style="padding: 8px; border: 1px solid #ddd;">${performance.p95ResponseTime.toFixed(2)} ms</td>
                    <td style="padding: 8px; border: 1px solid #ddd;">${performance.p95ResponseTime < 5000 ? '✅' : '⚠️'}</td>
                </tr>
                <tr>
                    <td style="padding: 8px; border: 1px solid #ddd;">Error Rate</td>
                    <td style="padding: 8px; border: 1px solid #ddd;">${(performance.errorRate * 100).toFixed(2)}%</td>
                    <td style="padding: 8px; border: 1px solid #ddd;">${performance.errorRate < 0.1 ? '✅' : '⚠️'}</td>
                </tr>
            </table>
        </div>
    </div>`;
    
    // Insert stage section after the first div in the HTML
    return baseHtml.replace('<div class="container">', `<div class="container">${stageSection}`);
}