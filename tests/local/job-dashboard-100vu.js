import { baseUrl, userId, freelanceId, sessionId } from '../../config/base-config.js';
import { getCookies } from '../../utils/session.js';
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";
import { textSummary } from "https://jslib.k6.io/k6-summary/0.0.1/index.js";
import { getTimestamp } from '../../utils/metrics.js';

// Import job scenarios (focusing on dashboard operations)
import {
    findWorkLanding
} from '../../utils/scenarios/job-scenarios.js';

// Job Dashboard 100 VUs Test - Focus on Dashboard Operations Only
export const options = {
    stages: [
        { duration: '2m', target: 100 },   // Ramp up to 100 VUs
        { duration: '5m', target: 100 },   // Stay at 100 VUs
        { duration: '2m', target: 0 },     // Ramp down
    ],
    
    thresholds: {
        http_req_duration: ['p(95)<8000'],  // More relaxed for complex dashboard
        http_req_failed: ['rate<0.15'],     // Allow higher error rate for complex operations
        'failed_assertions': ['count<30'],
    },
    
    // Extended timeouts for dashboard operations
    setupTimeout: '120s',
    teardownTimeout: '60s',
    
    // Tags for organization
    tags: {
        testType: 'job-dashboard',
        targetVUs: '100',
        environment: 'local',
        focus: 'dashboard-operations',
    },
};

const cookies = getCookies(sessionId);

export default function() {
    // Job dashboard scenario execution - Only dashboard operations
    // This tests the complex AJAX-heavy dashboard with all its components
    findWorkLanding(baseUrl, cookies);
}

// Custom handleSummary for job dashboard test
export function handleSummary(data) {
    const timestamp = getTimestamp();
    
    return {
        [`summary_job_dashboard_100vu_${timestamp}.html`]: htmlReport(data),
        stdout: textSummary(data, { indent: " ", enableColors: true }),
    };
}