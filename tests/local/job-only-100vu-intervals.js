import { baseUrl, userId, freelanceId, sessionId } from '../../config/base-config.js';
import { getCookies } from '../../utils/session.js';
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";
import { textSummary } from "https://jslib.k6.io/k6-summary/0.0.1/index.js";
import { getTimestamp } from '../../utils/metrics.js';
import { sleep } from 'k6';

// Import all job scenarios
import {
    findWorkLanding,
    searchJobs,
    getJobInfo,
    applyJob,
    saveJob
} from '../../utils/scenarios/job-scenarios.js';

// Job-Only 100 VUs Test with 1-2 Minute Intervals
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
        testType: 'job-only-intervals',
        targetVUs: '100',
        environment: 'local',
        focus: 'job-scenarios-with-intervals',
    },
};

const cookies = getCookies(sessionId);

export default function() {
    // Job-only scenario execution with realistic distribution
    const rand = Math.random();
    
    if (rand < 0.38) {
        // 38% - Find work dashboard (most common entry point)
        findWorkLanding(baseUrl, cookies);
    } else if (rand < 0.70) {
        // 32% - Job search (primary user activity)
        searchJobs(baseUrl, cookies);
    } else if (rand < 0.88) {
        // 18% - Job info (detail viewing)
        getJobInfo(baseUrl, cookies);
    } else if (rand < 0.95) {
        // 7% - Apply for job (conversion action)
        applyJob(baseUrl, cookies);
    } else {
        // 5% - Save job (bookmark action)
        saveJob(baseUrl, cookies);
    }
    
    // ⭐ ADD INTERVAL HERE: 1-2 minutes between job operations
    const intervalTime = Math.random() * 60 + 60; // Random between 60-120 seconds (1-2 minutes)
    console.log(`💤 Sleeping for ${Math.round(intervalTime)} seconds between job operations...`);
    sleep(intervalTime);
}

// Custom handleSummary for job-only test with intervals
export function handleSummary(data) {
    const timestamp = getTimestamp();
    
    return {
        [`summary_job_only_100vu_intervals_${timestamp}.html`]: htmlReport(data),
        stdout: textSummary(data, { indent: " ", enableColors: true }),
    };
}