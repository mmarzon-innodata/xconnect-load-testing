import { baseUrl, userId, freelanceId, sessionId } from '../../config/base-config.js';
import { getCookies } from '../../utils/session.js';
import { handleSummary } from '../../utils/reporting.js';
import { userProfileLanding, updatePositionTitle } from '../../utils/scenarios/profile-scenarios.js';
import { searchJobs, findWorkLanding } from '../../utils/scenarios/job-scenarios.js';

// Phase 5: 1000 VUs Local Test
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
    
    // Extended timeouts for maximum load
    setupTimeout: '180s',
    teardownTimeout: '90s',
    
    // Tags for organization
    tags: {
        testType: 'progressive-local',
        phase: '5',
        targetVUs: '1000',
        environment: 'local',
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