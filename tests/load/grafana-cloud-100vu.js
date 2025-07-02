import { baseUrl, userId, freelanceId, sessionId } from '../../config/base-config.js';
import { getCookies } from '../../utils/session.js';
import { handleSummary } from '../../utils/reporting.js';
import { userProfileLanding, updatePositionTitle } from '../../utils/scenarios/profile-scenarios.js';
import { searchJobs, findWorkLanding } from '../../utils/scenarios/job-scenarios.js';

// 100 VU test optimized for Grafana local + Cloud reporting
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
    
    // Cloud configuration
    cloud: {
        name: 'Synergy Freelancer - 100 VU Load Test',
        projectID: __ENV.K6_CLOUD_PROJECT_ID,
        note: 'Normal load test with local Grafana monitoring',
    },
    
    // Enhanced for better Grafana visualization
    setupTimeout: '60s',
    teardownTimeout: '30s',
    
    // Tags for better organization in cloud
    tags: {
        testType: 'load',
        environment: 'staging',
        team: 'performance',
    },
};

const cookies = getCookies(sessionId);

export default function() {
    // Mixed scenario execution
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