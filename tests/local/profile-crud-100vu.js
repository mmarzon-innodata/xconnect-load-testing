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

// Profile CRUD 100 VUs Test - Focus on Create/Update/Delete Operations
export const options = {
    stages: [
        { duration: '2m', target: 100 },   // Ramp up to 100 VUs
        { duration: '5m', target: 100 },   // Stay at 100 VUs
        { duration: '2m', target: 0 },     // Ramp down
    ],
    
    thresholds: {
        http_req_duration: ['p(95)<7000'],  // More relaxed for CRUD operations
        http_req_failed: ['rate<0.15'],     // Allow higher error rate for complex operations
        'failed_assertions': ['count<30'],
    },
    
    // Extended timeouts for CRUD operations
    setupTimeout: '90s',
    teardownTimeout: '45s',
    
    // Tags for organization
    tags: {
        testType: 'profile-crud',
        targetVUs: '100',
        environment: 'local',
        focus: 'crud-operations',
    },
};

const cookies = getCookies(sessionId);

export default function() {
    // Profile CRUD scenario execution - Focus on data modification operations
    const rand = Math.random();
    
    if (rand < 0.20) {
        // 20% - Profile updates (position title changes)
        updatePositionTitle(baseUrl, cookies, userId);
    } else if (rand < 0.35) {
        // 15% - Profile overview updates (text modifications)
        updateProfileOverview(baseUrl, cookies, userId);
    } else if (rand < 0.50) {
        // 15% - Language management (add/edit/delete languages)
        manageLanguage(baseUrl, cookies, freelanceId);
    } else if (rand < 0.65) {
        // 15% - Work preference updates (complex form data)
        updateWorkPreference(baseUrl, cookies, freelanceId);
    } else if (rand < 0.75) {
        // 10% - Education management (add/edit education records)
        addEducation(baseUrl, cookies, freelanceId);
    } else if (rand < 0.85) {
        // 10% - Bank info updates (sensitive financial data)
        updateBankInfo(baseUrl, cookies, freelanceId);
    } else if (rand < 0.92) {
        // 7% - Document management (file uploads and metadata)
        addDocuments(baseUrl, cookies, freelanceId);
    } else if (rand < 0.96) {
        // 4% - Photo upload (file operations)
        uploadPhoto(baseUrl, cookies);
    } else if (rand < 0.98) {
        // 2% - Save to ICAP (external system integration)
        saveToICAP(baseUrl, cookies, freelanceId);
    } else {
        // 2% - Profile landing (minimal read operations for baseline)
        userProfileLanding(baseUrl, cookies);
    }
}

// Custom handleSummary for profile CRUD test
export function handleSummary(data) {
    const timestamp = getTimestamp();
    
    return {
        [`summary_profile_crud_100vu_${timestamp}.html`]: htmlReport(data),
        stdout: textSummary(data, { indent: " ", enableColors: true }),
    };
}