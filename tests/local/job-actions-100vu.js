import { baseUrl, userId, freelanceId, sessionId } from '../../config/base-config.js';
import { getCookies } from '../../utils/session.js';
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";
import { textSummary } from "https://jslib.k6.io/k6-summary/0.0.1/index.js";
import { getTimestamp } from '../../utils/metrics.js';

// Import job scenarios (focusing on action operations)
import {
    findWorkLanding,
    searchJobs,
    getJobInfo,
    applyJob,
    saveJob
} from '../../utils/scenarios/job-scenarios.js';

// Job Actions 100 VUs Test - Focus on Application and Save Actions
export const options = {
    stages: [
        { duration: '2m', target: 100 },   // Ramp up to 100 VUs
        { duration: '5m', target: 100 },   // Stay at 100 VUs
        { duration: '2m', target: 0 },     // Ramp down
    ],
    
    thresholds: {
        http_req_duration: ['p(95)<6000'],  // More relaxed for action operations
        http_req_failed: ['rate<0.12'],     // Allow higher error rate for actions
        'failed_assertions': ['count<25'],
    },
    
    // Extended timeouts for action operations
    setupTimeout: '90s',
    teardownTimeout: '45s',
    
    // Tags for organization
    tags: {
        testType: 'job-actions',
        targetVUs: '100',
        environment: 'local',
        focus: 'application-save-actions',
    },
};

const cookies = getCookies(sessionId);

export default function() {
    // Job actions scenario execution - Focus on application and save operations
    const rand = Math.random();
    
    if (rand < 0.15) {
        // 15% - Find work dashboard (entry point)
        findWorkLanding(baseUrl, cookies);
    } else if (rand < 0.30) {
        // 15% - Job search (find jobs to act on)
        searchJobs(baseUrl, cookies);
    } else if (rand < 0.50) {
        // 20% - Job info (view details before action)
        getJobInfo(baseUrl, cookies);
    } else if (rand < 0.85) {
        // 35% - Apply for job (primary action)
        // Job application submission
        applyJob(baseUrl, cookies);
    } else {
        // 15% - Save job (secondary action)
        // Job saving functionality
        saveJob(baseUrl, cookies);
    }
}

// Custom handleSummary for job actions test
export function handleSummary(data) {
    const timestamp = getTimestamp();
    
    return {
        [`summary_job_actions_100vu_${timestamp}.html`]: htmlReport(data),
        stdout: textSummary(data, { indent: " ", enableColors: true }),
    };
}