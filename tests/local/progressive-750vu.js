import { baseUrl, userId, freelanceId, sessionId } from '../../config/base-config.js';
import { getCookies } from '../../utils/session.js';
import { handleSummary } from '../../utils/reporting.js';
import { userProfileLanding, updatePositionTitle } from '../../utils/scenarios/profile-scenarios.js';
import { searchJobs, findWorkLanding } from '../../utils/scenarios/job-scenarios.js';

// Phase 4: 750 VUs Local Test
export const options = {
    stages: [
        { duration: '4m', target: 750 },   // Ramp up to 750 VUs
        { duration: '5m', target: 750 },   // Stay at 750 VUs
        { duration: '3m', target: 0 },     // Ramp down
    ],
    
    thresholds: {
        http_req_duration: ['p(95)<10000'], // More relaxed for high load
        http_req_failed: ['rate<0.25'],
        'failed_assertions': ['count<150'],
    },
    
    // Extended timeouts for high load
    setupTimeout: '150s',
    teardownTimeout: '75s',
    
    // Tags for organization
    tags: {
        testType: 'progressive-local',
        phase: '4',
        targetVUs: '750',
        environment: 'local',
    },
};

const cookies = getCookies(sessionId);

export default function() {
    // Mixed scenario execution for 750 VUs
    const rand = Math.random();
    
    if (rand < 0.3) {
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