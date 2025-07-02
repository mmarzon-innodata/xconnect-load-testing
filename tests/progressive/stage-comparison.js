import { baseUrl, userId, freelanceId, sessionId } from '../../config/base-config.js';
import { getCookies } from '../../utils/session.js';
import { handleProgressiveLoadSummary } from '../../utils/stage-reporting.js';
import { userProfileLanding } from '../../utils/scenarios/profile-scenarios.js';
import { searchJobs, findWorkLanding } from '../../utils/scenarios/job-scenarios.js';

// Individual stage tests for comparison
export const options = {
    scenarios: {
        // Stage 1: 250 VUs
        stage_250: {
            executor: 'ramping-vus',
            startVUs: 0,
            stages: [
                { duration: '2m', target: 250 },
                { duration: '5m', target: 250 },
                { duration: '1m', target: 0 },
            ],
            exec: 'stage250Test',
            tags: { stage: '250' },
        },
        
        // Stage 2: 500 VUs (runs after stage 1)
        stage_500: {
            executor: 'ramping-vus',
            startVUs: 0,
            stages: [
                { duration: '2m', target: 500 },
                { duration: '5m', target: 500 },
                { duration: '1m', target: 0 },
            ],
            exec: 'stage500Test',
            tags: { stage: '500' },
            startTime: '8m', // Start after stage 1 completes
        },
        
        // Stage 3: 750 VUs
        stage_750: {
            executor: 'ramping-vus',
            startVUs: 0,
            stages: [
                { duration: '2m', target: 750 },
                { duration: '5m', target: 750 },
                { duration: '1m', target: 0 },
            ],
            exec: 'stage750Test',
            tags: { stage: '750' },
            startTime: '16m', // Start after stage 2 completes
        },
        
        // Stage 4: 1000 VUs
        stage_1000: {
            executor: 'ramping-vus',
            startVUs: 0,
            stages: [
                { duration: '2m', target: 1000 },
                { duration: '5m', target: 1000 },
                { duration: '1m', target: 0 },
            ],
            exec: 'stage1000Test',
            tags: { stage: '1000' },
            startTime: '24m', // Start after stage 3 completes
        },
    },
    
    thresholds: {
        // Stage-specific thresholds
        'http_req_duration{stage:250}': ['p(95)<3000'],
        'http_req_duration{stage:500}': ['p(95)<5000'],
        'http_req_duration{stage:750}': ['p(95)<7000'],
        'http_req_duration{stage:1000}': ['p(95)<10000'],
        
        'http_req_failed{stage:250}': ['rate<0.05'],
        'http_req_failed{stage:500}': ['rate<0.1'],
        'http_req_failed{stage:750}': ['rate<0.15'],
        'http_req_failed{stage:1000}': ['rate<0.2'],
    },
};

const cookies = getCookies(sessionId);

export function stage250Test() {
    // Light mixed load for 250 VUs
    const rand = Math.random();
    if (rand < 0.7) {
        userProfileLanding(baseUrl, cookies);
    } else {
        findWorkLanding(baseUrl, cookies);
    }
}

export function stage500Test() {
    // Moderate mixed load for 500 VUs
    const rand = Math.random();
    if (rand < 0.5) {
        userProfileLanding(baseUrl, cookies);
    } else if (rand < 0.8) {
        searchJobs(baseUrl, cookies);
    } else {
        findWorkLanding(baseUrl, cookies);
    }
}

export function stage750Test() {
    // Heavy search-focused load for 750 VUs
    const rand = Math.random();
    if (rand < 0.3) {
        userProfileLanding(baseUrl, cookies);
    } else if (rand < 0.8) {
        searchJobs(baseUrl, cookies);
    } else {
        findWorkLanding(baseUrl, cookies);
    }
}

export function stage1000Test() {
    // Maximum load mix for 1000 VUs
    const rand = Math.random();
    if (rand < 0.25) {
        userProfileLanding(baseUrl, cookies);
    } else if (rand < 0.75) {
        searchJobs(baseUrl, cookies);
    } else {
        findWorkLanding(baseUrl, cookies);
    }
}

export { handleProgressiveLoadSummary as handleSummary };