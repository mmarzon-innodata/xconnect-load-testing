import { baseUrl, userId, freelanceId, sessionId } from '../../config/base-config.js';
import { getCookies } from '../../utils/session.js';
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";
import { textSummary } from "https://jslib.k6.io/k6-summary/0.0.1/index.js";
import { getTimestamp } from '../../utils/metrics.js';
import { sleep } from 'k6';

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

// Profile-Only 100 VUs Test with 1-2 Minute Intervals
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
        testType: 'profile-only-intervals',
        targetVUs: '100',
        environment: 'local',
        focus: 'profile-scenarios-with-intervals',
    },
};

const cookies = getCookies(sessionId);

export default function() {
    // Profile-only scenario execution with comprehensive distribution
    const rand = Math.random();
    
    if (rand < 0.25) {
        // 25% - Core profile operations (most frequent)
        userProfileLanding(baseUrl, cookies);
    } else if (rand < 0.42) {
        // 17% - Profile updates (frequent user action)
        updatePositionTitle(baseUrl, cookies, userId);
    } else if (rand < 0.50) {
        // 8% - Photo upload (file operations)
        uploadPhoto(baseUrl, cookies);
    } else if (rand < 0.58) {
        // 8% - Public view (read operations)
        seePublicView(baseUrl, cookies, freelanceId);
    } else if (rand < 0.67) {
        // 9% - Profile overview (text updates)
        updateProfileOverview(baseUrl, cookies, userId);
    } else if (rand < 0.75) {
        // 8% - Language management (CRUD operations)
        manageLanguage(baseUrl, cookies, freelanceId);
    } else if (rand < 0.83) {
        // 8% - Work preferences (form submissions)
        updateWorkPreference(baseUrl, cookies, freelanceId);
    } else if (rand < 0.88) {
        // 5% - Education (complex operations)
        addEducation(baseUrl, cookies, freelanceId);
    } else if (rand < 0.93) {
        // 5% - Bank info (sensitive data)
        updateBankInfo(baseUrl, cookies, freelanceId);
    } else if (rand < 0.97) {
        // 4% - Documents (file uploads)
        addDocuments(baseUrl, cookies, freelanceId);
    } else {
        // 3% - Save to ICAP (external integration)
        saveToICAP(baseUrl, cookies, freelanceId);
    }
    
    // ⭐ ADD INTERVAL HERE: 1-2 minutes between profile operations
    const intervalTime = Math.random() * 60 + 60; // Random between 60-120 seconds (1-2 minutes)
    console.log(`💤 Sleeping for ${Math.round(intervalTime)} seconds between profile operations...`);
    sleep(intervalTime);
}

// Custom handleSummary for profile-only test with intervals
export function handleSummary(data) {
    const timestamp = getTimestamp();
    
    return {
        [`summary_profile_only_100vu_intervals_${timestamp}.html`]: htmlReport(data),
        stdout: textSummary(data, { indent: " ", enableColors: true }),
    };
}