import { baseUrl, userId, freelanceId, sessionId } from '../../config/base-config.js';
import { getCookies } from '../../utils/session.js';
import { handleSummary } from '../../utils/reporting.js';
import { userProfileLanding, updatePositionTitle } from '../../utils/scenarios/profile-scenarios.js';
import { searchJobs, findWorkLanding } from '../../utils/scenarios/job-scenarios.js';

// Normal 100 VU load test using base configuration
export const options = {
    stages: [
        { duration: '2m', target: 100 },   // Ramp up to 100 VUs over 2 minutes
        { duration: '5m', target: 100 },   // Stay at 100 VUs for 5 minutes
        { duration: '2m', target: 0 },     // Ramp down to 0 VUs over 2 minutes
    ],
    
    // Use standard thresholds from base config
    thresholds: {
        http_req_duration: ['p(95)<5000'],  // 95% of requests should complete within 5s
        http_req_failed: ['rate<0.1'],      // Less than 10% of requests should fail
        'failed_assertions': ['count<20'],   // Allow some failed assertions
    },
    
    // Extended timeouts for better stability
    setupTimeout: '60s',
    teardownTimeout: '30s',
};

// Use session cookies from base config
const cookies = getCookies(sessionId);

export default function() {
    // Mixed scenario execution using base config values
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
        // 10% - Profile updates using userId from base config
        updatePositionTitle(baseUrl, cookies, userId);
    }
}

// Use the standard reporting from utils
export { handleSummary };