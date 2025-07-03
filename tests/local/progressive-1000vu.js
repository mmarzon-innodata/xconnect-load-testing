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

// Phase 5: 1000 VUs Local Test with All Scenarios
export const options = {
    stages: [
        { duration: '5m', target: 1000 },  // Ramp up to 1000 VUs
        { duration: '8m', target: 1000 },  // Stay at 1000 VUs
        { duration: '3m', target: 0 },     // Ramp down
    ],
    
    thresholds: {
        http_req_duration: ['p(95)<15000'], // Very relaxed for maximum load
        http_req_failed: ['rate<0.3'],
        'failed_assertions': ['count<200'],
    },
    
    // Extended timeouts for maximum load
    setupTimeout: '180s',
    teardownTimeout: '90s',
    
    // Tags for organization
    tags: {
        testType: 'progressive-local',
        phase: '5',
        targetVUs: '1000',
        environment: 'local',
    },
};

const cookies = getCookies(sessionId);

export default function() {
    // Comprehensive scenario execution for 1000 VUs - Maximum stress test
    const rand = Math.random();
    
    // Profile scenarios (30% of traffic - minimal for maximum load)
    if (rand < 0.06) {
        // 6% - Core profile operations
        userProfileLanding(baseUrl, cookies);
    } else if (rand < 0.12) {
        // 6% - Profile updates
        updatePositionTitle(baseUrl, cookies, userId);
    } else if (rand < 0.15) {
        // 3% - Photo upload
        uploadPhoto(baseUrl, cookies);
    } else if (rand < 0.18) {
        // 3% - Public view
        seePublicView(baseUrl, cookies, freelanceId);
    } else if (rand < 0.21) {
        // 3% - Profile overview
        updateProfileOverview(baseUrl, cookies, userId);
    } else if (rand < 0.24) {
        // 3% - Language management
        manageLanguage(baseUrl, cookies, freelanceId);
    } else if (rand < 0.27) {
        // 3% - Work preferences
        updateWorkPreference(baseUrl, cookies, freelanceId);
    } else if (rand < 0.28) {
        // 1% - Education
        addEducation(baseUrl, cookies, freelanceId);
    } else if (rand < 0.29) {
        // 1% - Bank info
        updateBankInfo(baseUrl, cookies, freelanceId);
    } else if (rand < 0.30) {
        // 1% - Documents (very minimal)
        addDocuments(baseUrl, cookies, freelanceId);
    }
    // Skip ICAP for maximum load testing
    
    // Job scenarios (70% of traffic - maximum job search stress)
    else if (rand < 0.50) {
        // 20% - Find work dashboard
        findWorkLanding(baseUrl, cookies);
    } else if (rand < 0.80) {
        // 30% - Job search (maximum load)
        searchJobs(baseUrl, cookies);
    } else if (rand < 0.93) {
        // 13% - Job info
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
        [`summary_phase5_1000vu_${timestamp}.html`]: htmlReport(data),
        stdout: textSummary(data, { indent: " ", enableColors: true }),
    };
}