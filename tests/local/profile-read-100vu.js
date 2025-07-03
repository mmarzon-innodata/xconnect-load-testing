import { baseUrl, userId, freelanceId, sessionId } from '../../config/base-config.js';
import { getCookies } from '../../utils/session.js';
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";
import { textSummary } from "https://jslib.k6.io/k6-summary/0.0.1/index.js";
import { getTimestamp } from '../../utils/metrics.js';

// Import profile scenarios (focusing on read operations)
import {
    userProfileLanding,
    seePublicView
} from '../../utils/scenarios/profile-scenarios.js';

// Profile Read-Only 100 VUs Test - Focus on Read Operations Only
export const options = {
    stages: [
        { duration: '2m', target: 100 },   // Ramp up to 100 VUs
        { duration: '5m', target: 100 },   // Stay at 100 VUs
        { duration: '2m', target: 0 },     // Ramp down
    ],
    
    thresholds: {
        http_req_duration: ['p(95)<3000'],  // Stricter for read operations
        http_req_failed: ['rate<0.05'],     // Lower error tolerance for reads
        'failed_assertions': ['count<10'],
    },
    
    // Standard timeouts for read operations
    setupTimeout: '60s',
    teardownTimeout: '30s',
    
    // Tags for organization
    tags: {
        testType: 'profile-read',
        targetVUs: '100',
        environment: 'local',
        focus: 'read-operations',
    },
};

const cookies = getCookies(sessionId);

export default function() {
    // Profile read-only scenario execution - Only read operations
    const rand = Math.random();
    
    if (rand < 0.70) {
        // 70% - User profile landing (main profile page)
        userProfileLanding(baseUrl, cookies);
    } else {
        // 30% - Public profile view (external view)
        seePublicView(baseUrl, cookies, freelanceId);
    }
}

// Custom handleSummary for profile read test
export function handleSummary(data) {
    const timestamp = getTimestamp();
    
    return {
        [`summary_profile_read_100vu_${timestamp}.html`]: htmlReport(data),
        stdout: textSummary(data, { indent: " ", enableColors: true }),
    };
}