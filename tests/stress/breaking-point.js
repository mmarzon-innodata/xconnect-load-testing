import { baseUrl, userId, freelanceId, sessionId } from '../../config/base-config.js';
import { getCookies } from '../../utils/session.js';
import { handleSummary } from '../../utils/reporting.js';
import { userProfileLanding } from '../../utils/scenarios/profile-scenarios.js';
import { searchJobs } from '../../utils/scenarios/job-scenarios.js';

// Stress test configuration - find breaking point
export const options = {
    stages: [
        { duration: '2m', target: 10 },   // Ramp up to 10 users
        { duration: '5m', target: 50 },   // Ramp up to 50 users
        { duration: '5m', target: 100 },  // Ramp up to 100 users
        { duration: '5m', target: 200 },  // Ramp up to 200 users
        { duration: '10m', target: 200 }, // Stay at 200 users
        { duration: '3m', target: 0 },    // Ramp down to 0 users
    ],
    thresholds: {
        http_req_duration: ['p(95)<10000'], // Relaxed thresholds for stress testing
        http_req_failed: ['rate<0.3'],
    },
};

const cookies = getCookies(sessionId);

export default function() {
    // Stress test scenarios
    if (Math.random() < 0.7) {
        userProfileLanding(baseUrl, cookies);
    } else {
        searchJobs(baseUrl, cookies);
    }
}

export { handleSummary };