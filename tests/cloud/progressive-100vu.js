import { baseUrl, userId, freelanceId, sessionId, phase1VUs } from '../../config/progressive-config.js';
import { getCookies } from '../../utils/session.js';
import { handleSummary } from '../../utils/reporting.js';
import { userProfileLanding, updatePositionTitle } from '../../utils/scenarios/profile-scenarios.js';
import { searchJobs, findWorkLanding } from '../../utils/scenarios/job-scenarios.js';

// Phase 1: 100 VUs Cloud Test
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
    
    // K6 Cloud configuration
    cloud: {
        name: 'Progressive Load Test - Phase 1 (100 VUs)',
        projectID: __ENV.K6_CLOUD_PROJECT_ID,
        note: 'Phase 1: Baseline 100 VU test using base-config.js allocation',
        tags: {
            testType: 'progressive',
            phase: '1',
            targetVUs: '100',
            environment: 'staging',
            team: 'performance',
        },
    },
};

const cookies = getCookies(sessionId);

export default function() {
    // Mixed scenario execution for 100 VUs
    const rand = Math.random();
    
    if (rand < 0.4) {
        // 40% - User profile operations
        userProfileLanding(baseUrl, cookies);
    } else if (rand < 0.7) {
        // 30% - Job search operations
        searchJobs(baseUrl, cookies);
    } else if (rand < 0.9) {
        // 20% - Find work dashboard
        findWorkLanding(baseUrl, cookies);
    } else {
        // 10% - Profile updates
        updatePositionTitle(baseUrl, cookies, userId);
    }
}

export { handleSummary };