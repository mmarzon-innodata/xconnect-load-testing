import { baseUrl, userId, freelanceId, sessionId } from '../../config/base-config.js';
import { getCookies } from '../../utils/session.js';
import { handleSummary } from '../../utils/reporting.js';
import { userProfileLanding, updatePositionTitle } from '../../utils/scenarios/profile-scenarios.js';
import { searchJobs, findWorkLanding } from '../../utils/scenarios/job-scenarios.js';

// Phase 2: 250 VUs Local Test
export const options = {
    stages: [
        { duration: '3m', target: 250 },   // Ramp up to 250 VUs
        { duration: '5m', target: 250 },   // Stay at 250 VUs
        { duration: '2m', target: 0 },     // Ramp down
    ],
    
    thresholds: {
        http_req_duration: ['p(95)<6000'],  // Slightly relaxed for higher load
        http_req_failed: ['rate<0.15'],
        'failed_assertions': ['count<50'],
    },
    
    // Extended timeouts for higher load
    setupTimeout: '90s',
    teardownTimeout: '45s',
    
    // Tags for organization
    tags: {
        testType: 'progressive-local',
        phase: '2',
        targetVUs: '250',
        environment: 'local',
    },
};

const cookies = getCookies(sessionId);

export default function() {
    // Mixed scenario execution for 250 VUs
    const rand = Math.random();
    
    if (rand < 0.4) {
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