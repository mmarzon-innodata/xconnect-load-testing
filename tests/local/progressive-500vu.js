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

// Import all job scenarios
import {
    findWorkLanding,
    searchJobs,
    getJobInfo,
    applyJob,
    saveJob
} from '../../utils/scenarios/job-scenarios.js';

// Phase 3: 500 VUs Local Test with All Scenarios
export const options = {
    stages: [
        { duration: '3m', target: 500 },   // Ramp up to 500 VUs
        { duration: '5m', target: 500 },   // Stay at 500 VUs
        { duration: '2m', target: 0 },     // Ramp down
    ],
    
    thresholds: {
        http_req_duration: ['p(95)<8000'],  // More relaxed for higher load
        http_req_failed: ['rate<0.2'],
        'failed_assertions': ['count<100'],
    },
    
    // Extended timeouts for higher load
    setupTimeout: '120s',
    teardownTimeout: '60s',
    
    // Tags for organization
    tags: {
        testType: 'progressive-local',
        phase: '3',
        targetVUs: '500',
        environment: 'local',
    },
};

const cookies = getCookies(sessionId);

export default function() {
    // Comprehensive scenario execution for 500 VUs - Job-heavy load
    const rand = Math.random();
    
    // Profile scenarios (45% of traffic - reduced for job-focused load)
    if (rand < 0.10) {
        // 10% - Core profile operations
        userProfileLanding(baseUrl, cookies);
    } else if (rand < 0.18) {
        // 8% - Profile updates
        updatePositionTitle(baseUrl, cookies, userId);
    } else if (rand < 0.23) {
        // 5% - Photo upload
        uploadPhoto(baseUrl, cookies);
    } else if (rand < 0.28) {
        // 5% - Public view
        seePublicView(baseUrl, cookies, freelanceId);
    } else if (rand < 0.32) {
        // 4% - Profile overview
        updateProfileOverview(baseUrl, cookies, userId);
    } else if (rand < 0.36) {
        // 4% - Language management
        manageLanguage(baseUrl, cookies, freelanceId);
    } else if (rand < 0.40) {
        // 4% - Work preferences
        updateWorkPreference(baseUrl, cookies, freelanceId);
    } else if (rand < 0.42) {
        // 2% - Education
        addEducation(baseUrl, cookies, freelanceId);
    } else if (rand < 0.44) {
        // 2% - Bank info
        updateBankInfo(baseUrl, cookies, freelanceId);
    } else if (rand < 0.45) {
        // 1% - Documents
        addDocuments(baseUrl, cookies, freelanceId);
    } else if (rand < 0.45) {
        // 0% - Save to ICAP (reduced for performance)
        saveToICAP(baseUrl, cookies, freelanceId);
    }
    
    // Job scenarios (55% of traffic - increased for job-focused testing)
    else if (rand < 0.65) {
        // 20% - Find work dashboard
        findWorkLanding(baseUrl, cookies);
    } else if (rand < 0.83) {
        // 18% - Job search (heavy load)
        searchJobs(baseUrl, cookies);
    } else if (rand < 0.93) {
        // 10% - Job info
        getJobInfo(baseUrl, cookies);
    } else if (rand < 0.97) {
        // 4% - Apply for job
        applyJob(baseUrl, cookies);
    } else {
        // 3% - Save job
        saveJob(baseUrl, cookies);
    }
}

// Custom handleSummary that creates directory if needed
export function handleSummary(data) {
    const timestamp = getTimestamp();
    
    return {
        [`summary_phase3_500vu_${timestamp}.html`]: htmlReport(data),
        stdout: textSummary(data, { indent: " ", enableColors: true }),
    };
}