import { baseUrl, userId, freelanceId, sessionId, phase3VUs } from '../../config/progressive-config.js';
import { getCookies } from '../../utils/session.js';
import { handleSummary } from '../../utils/reporting.js';
import { userProfileLanding, updatePositionTitle } from '../../utils/scenarios/profile-scenarios.js';
import { searchJobs, findWorkLanding } from '../../utils/scenarios/job-scenarios.js';

// Phase 3: 500 VUs Cloud Test
export const options = {
    stages: [
        { duration: '3m', target: 500 },   // Ramp up to 500 VUs
        { duration: '5m', target: 500 },   // Stay at 500 VUs
        { duration: '2m', target: 0 },     // Ramp down
    ],
    
    thresholds: {
        http_req_duration: ['p(95)<8000'],  // More relaxed for higher load
        http_req_failed: ['rate<0.2'],
        'failed_assertions': ['count<100'],
    },
    
    // K6 Cloud configuration
    cloud: {
        name: 'Progressive Load Test - Phase 3 (500 VUs)',
        projectID: __ENV.K6_CLOUD_PROJECT_ID,
        note: 'Phase 3: 500 VU test (5x base allocation)',
        tags: {
            testType: 'progressive',
            phase: '3',
            targetVUs: '500',
            environment: 'staging',
            team: 'performance',
        },
    },
};

const cookies = getCookies(sessionId);

export default function() {
    // Mixed scenario execution for 500 VUs
    const rand = Math.random();
    
    if (rand < 0.35) {
        userProfileLanding(baseUrl, cookies);
    } else if (rand < 0.7) {
        searchJobs(baseUrl, cookies);
    } else if (rand < 0.9) {
        findWorkLanding(baseUrl, cookies);
    } else {
        updatePositionTitle(baseUrl, cookies, userId);
    }
}

export { handleSummary };