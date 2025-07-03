import { baseUrl, userId, freelanceId, sessionId } from '../../config/base-config.js';
import { getCookies } from '../../utils/session.js';
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";
import { textSummary } from "https://jslib.k6.io/k6-summary/0.0.1/index.js";
import { getTimestamp } from '../../utils/metrics.js';

// Import job scenarios (focusing on search operations)
import {
    findWorkLanding,
    searchJobs,
    getJobInfo
} from '../../utils/scenarios/job-scenarios.js';

// Job Search-Focused 100 VUs Test - Focus on Search and Browse Operations
export const options = {
    stages: [
        { duration: '2m', target: 100 },   // Ramp up to 100 VUs
        { duration: '5m', target: 100 },   // Stay at 100 VUs
        { duration: '2m', target: 0 },     // Ramp down
    ],
    
    thresholds: {
        http_req_duration: ['p(95)<4000'],  // Stricter for search operations
        http_req_failed: ['rate<0.08'],     // Lower error tolerance for searches
        'failed_assertions': ['count<15'],
    },
    
    // Standard timeouts for search operations
    setupTimeout: '60s',
    teardownTimeout: '30s',
    
    // Tags for organization
    tags: {
        testType: 'job-search',
        targetVUs: '100',
        environment: 'local',
        focus: 'search-browse-operations',
    },
};

const cookies = getCookies(sessionId);

export default function() {
    // Job search-focused scenario execution - Heavy search and browse operations
    const rand = Math.random();
    
    if (rand < 0.25) {
        // 25% - Find work dashboard (entry point)
        findWorkLanding(baseUrl, cookies);
    } else if (rand < 0.80) {
        // 55% - Job search (heavy search focus)
        // Multiple search operations with different terms
        searchJobs(baseUrl, cookies);
    } else {
        // 20% - Job info (detail viewing after search)
        // JSON API calls for job details
        getJobInfo(baseUrl, cookies);
    }
}

// Custom handleSummary for job search test
export function handleSummary(data) {
    const timestamp = getTimestamp();
    
    return {
        [`summary_job_search_100vu_${timestamp}.html`]: htmlReport(data),
        stdout: textSummary(data, { indent: " ", enableColors: true }),
    };
}