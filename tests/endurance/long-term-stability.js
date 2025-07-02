import { baseUrl, userId, freelanceId, sessionId } from '../../config/base-config.js';
import { getCookies } from '../../utils/session.js';
import { handleSummary } from '../../utils/reporting.js';
import { userProfileLanding, updatePositionTitle } from '../../utils/scenarios/profile-scenarios.js';
import { searchJobs, findWorkLanding } from '../../utils/scenarios/job-scenarios.js';

// Endurance test configuration - long-term stability
export const options = {
    stages: [
        { duration: '5m', target: 20 },   // Ramp up
        { duration: '60m', target: 20 },  // Stay at 20 users for 1 hour
        { duration: '5m', target: 0 },    // Ramp down
    ],
    thresholds: {
        http_req_duration: ['p(95)<5000'],
        http_req_failed: ['rate<0.1'],
    },
};

const cookies = getCookies(sessionId);

export default function() {
    // Endurance test scenarios - simulate sustained usage
    const rand = Math.random();
    
    if (rand < 0.4) {
        userProfileLanding(baseUrl, cookies);
    } else if (rand < 0.6) {
        findWorkLanding(baseUrl, cookies);
    } else if (rand < 0.8) {
        searchJobs(baseUrl, cookies);
    } else {
        updatePositionTitle(baseUrl, cookies, userId);
    }
}

export { handleSummary };