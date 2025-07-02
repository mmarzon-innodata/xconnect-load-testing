import { baseUrl, userId, freelanceId, sessionId } from '../../config/base-config.js';
import { getCookies } from '../../utils/session.js';
import { handleSummary } from '../../utils/reporting.js';
import { userProfileLanding } from '../../utils/scenarios/profile-scenarios.js';
import { searchJobs, getJobInfo } from '../../utils/scenarios/job-scenarios.js';

// Spike test configuration - sudden traffic surge
export const options = {
    stages: [
        { duration: '1m', target: 5 },    // Normal load
        { duration: '30s', target: 100 }, // Sudden spike
        { duration: '2m', target: 100 },  // Maintain spike
        { duration: '30s', target: 5 },   // Return to normal
        { duration: '1m', target: 5 },    // Normal load
    ],
    thresholds: {
        http_req_duration: ['p(95)<8000'],
        http_req_failed: ['rate<0.2'],
    },
};

const cookies = getCookies(sessionId);

export default function() {
    // Spike test scenarios - simulate real user behavior during traffic surge
    const rand = Math.random();
    
    if (rand < 0.5) {
        userProfileLanding(baseUrl, cookies);
    } else if (rand < 0.8) {
        searchJobs(baseUrl, cookies);
    } else {
        getJobInfo(baseUrl, cookies);
    }
}

export { handleSummary };