import { baseUrl, userId, freelanceId, sessionId } from '../../config/base-config.js';
import { getCookies } from '../../utils/session.js';
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";
import { textSummary } from "https://jslib.k6.io/k6-summary/0.0.1/index.js";
import { getTimestamp } from '../../utils/metrics.js';

// Import all job scenarios
import {
    findWorkLanding,
    searchJobs,
    getJobInfo,
    applyJob,
    saveJob
} from '../../utils/scenarios/job-scenarios.js';

// Job-Heavy 100 VUs Test - Focus on Core Job Operations
export const options = {
    stages: [
        { duration: '2m', target: 100 },   // Ramp up to 100 VUs
        { duration: '5m', target: 100 },   // Stay at 100 VUs
        { duration: '2m', target: 0 },     // Ramp down
    ],
    
    thresholds: {
        http_req_duration: ['p(95)<5000'],
        http_req_failed: ['rate<0.1'],
        'failed_assertions': ['count<20'],
    },
    
    // Extended timeouts for better stability
    setupTimeout: '60s',
    teardownTimeout: '30s',
    
    // Tags for organization
    tags: {
        testType: 'job-heavy',
        targetVUs: '100',
        environment: 'local',
        focus: 'core-job-operations',
    },
};

const cookies = getCookies(sessionId);

export default function() {
    // Job-heavy scenario execution - Focus on most common job operations
    const rand = Math.random();
    
    if (rand < 0.45) {
        // 45% - Find work dashboard (most frequent entry point)
        // This includes complex AJAX calls and dashboard loading
        findWorkLanding(baseUrl, cookies);
    } else if (rand < 0.80) {
        // 35% - Job search (primary user activity)
        // Search functionality with pagination
        searchJobs(baseUrl, cookies);
    } else if (rand < 0.92) {
        // 12% - Job info (detail viewing)
        // JSON API calls for job details
        getJobInfo(baseUrl, cookies);
    } else if (rand < 0.97) {
        // 5% - Apply for job (conversion action)
        // Job application submission
        applyJob(baseUrl, cookies);
    } else {
        // 3% - Save job (bookmark action)
        // Job saving functionality
        saveJob(baseUrl, cookies);
    }
}

// Custom handleSummary for job-heavy test
export function handleSummary(data) {
    const timestamp = getTimestamp();
    
    return {
        [`summary_job_heavy_100vu_${timestamp}.html`]: htmlReport(data),
        stdout: textSummary(data, { indent: " ", enableColors: true }),
    };
}