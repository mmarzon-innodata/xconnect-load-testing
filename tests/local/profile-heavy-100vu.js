import { baseUrl, userId, freelanceId, sessionId } from '../../config/base-config.js';
import { getCookies } from '../../utils/session.js';
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";
import { textSummary } from "https://jslib.k6.io/k6-summary/0.0.1/index.js";
import { getTimestamp } from '../../utils/metrics.js';

// Import all profile scenarios
import {
    userProfileLanding,
    updatePositionTitle,
    uploadPhoto,
    seePublicView,
    updateProfileOverview,
    manageLanguage,
    updateWorkPreference,
    addEducation,
    updateBankInfo,
    addDocuments,
    saveToICAP
} from '../../utils/scenarios/profile-scenarios.js';

// Profile-Heavy 100 VUs Test - Focus on Core Profile Operations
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
    
    // Extended timeouts for better stability
    setupTimeout: '60s',
    teardownTimeout: '30s',
    
    // Tags for organization
    tags: {
        testType: 'profile-heavy',
        targetVUs: '100',
        environment: 'local',
        focus: 'core-profile-operations',
    },
};

const cookies = getCookies(sessionId);

export default function() {
    // Profile-heavy scenario execution - Focus on most common operations
    const rand = Math.random();
    
    if (rand < 0.40) {
        // 40% - Core profile landing (most frequent)
        userProfileLanding(baseUrl, cookies);
    } else if (rand < 0.65) {
        // 25% - Profile updates (very frequent user action)
        updatePositionTitle(baseUrl, cookies, userId);
    } else if (rand < 0.80) {
        // 15% - Profile overview updates (common text updates)
        updateProfileOverview(baseUrl, cookies, userId);
    } else if (rand < 0.90) {
        // 10% - Public view (read operations)
        seePublicView(baseUrl, cookies, freelanceId);
    } else if (rand < 0.95) {
        // 5% - Work preferences (form submissions)
        updateWorkPreference(baseUrl, cookies, freelanceId);
    } else if (rand < 0.97) {
        // 2% - Language management (CRUD operations)
        manageLanguage(baseUrl, cookies, freelanceId);
    } else if (rand < 0.98) {
        // 1% - Photo upload (file operations)
        uploadPhoto(baseUrl, cookies);
    } else if (rand < 0.99) {
        // 1% - Education (complex operations)
        addEducation(baseUrl, cookies, freelanceId);
    } else {
        // 1% - Bank info (sensitive data operations)
        updateBankInfo(baseUrl, cookies, freelanceId);
    }
}

// Custom handleSummary for profile-heavy test
export function handleSummary(data) {
    const timestamp = getTimestamp();
    
    return {
        [`summary_profile_heavy_100vu_${timestamp}.html`]: htmlReport(data),
        stdout: textSummary(data, { indent: " ", enableColors: true }),
    };
}