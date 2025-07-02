import { baseUrl, userId, freelanceId, sessionId, phase5VUs } from '../../config/progressive-config.js';
import { getCookies } from '../../utils/session.js';
import { handleSummary } from '../../utils/reporting.js';
import { userProfileLanding, updatePositionTitle } from '../../utils/scenarios/profile-scenarios.js';
import { searchJobs, findWorkLanding } from '../../utils/scenarios/job-scenarios.js';

// Phase 5: 1000 VUs Cloud Test
export const options = {
    stages: [
        { duration: '5m', target: 1000 },  // Ramp up to 1000 VUs
        { duration: '8m', target: 1000 },  // Stay at 1000 VUs
        { duration: '3m', target: 0 },     // Ramp down
    ],
    
    thresholds: {
        http_req_duration: ['p(95)<15000'], // Very relaxed for maximum load
        http_req_failed: ['rate<0.3'],
        'failed_assertions': ['count<200'],
    },
    
    // K6 Cloud configuration
    cloud: {
        name: 'Progressive Load Test - Phase 5 (1000 VUs)',
        projectID: __ENV.K6_CLOUD_PROJECT_ID,
        note: 'Phase 5: Maximum 1000 VU test (10x base allocation)',
        tags: {
            testType: 'progressive',
            phase: '5',
            targetVUs: '1000',
            environment: 'staging',
            team: 'performance',
        },
    },
};

const cookies = getCookies(sessionId);

export default function() {
    // Mixed scenario execution for 1000 VUs
    const rand = Math.random();
    
    if (rand < 0.25) {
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