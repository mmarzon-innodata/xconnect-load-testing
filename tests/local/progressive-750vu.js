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

// Phase 4: 750 VUs Local Test with All Scenarios
export const options = {
    stages: [
        { duration: '4m', target: 750 },   // Ramp up to 750 VUs
        { duration: '5m', target: 750 },   // Stay at 750 VUs
        { duration: '3m', target: 0 },     // Ramp down
    ],
    
    thresholds: {
        http_req_duration: ['p(95)<10000'], // More relaxed for high load
        http_req_failed: ['rate<0.25'],
        'failed_assertions': ['count<150'],
    },
    
    // Extended timeouts for high load
    setupTimeout: '150s',
    teardownTimeout: '75s',
    
    // Tags for organization
    tags: {
        testType: 'progressive-local',
        phase: '4',
        targetVUs: '750',
        environment: 'local',
    },
};

const cookies = getCookies(sessionId);

export default function() {
    // Comprehensive scenario execution for 750 VUs - Search-heavy stress test
    const rand = Math.random();
    
    // Profile scenarios (35% of traffic - reduced for stress testing)
    if (rand < 0.08) {
        // 8% - Core profile operations
        userProfileLanding(baseUrl, cookies);
    } else if (rand < 0.15) {
        // 7% - Profile updates
        updatePositionTitle(baseUrl, cookies, userId);
    } else if (rand < 0.19) {
        // 4% - Photo upload
        uploadPhoto(baseUrl, cookies);
    } else if (rand < 0.23) {
        // 4% - Public view
        seePublicView(baseUrl, cookies, freelanceId);
    } else if (rand < 0.26) {
        // 3% - Profile overview
        updateProfileOverview(baseUrl, cookies, userId);
    } else if (rand < 0.29) {
        // 3% - Language management
        manageLanguage(baseUrl, cookies, freelanceId);
    } else if (rand < 0.32) {
        // 3% - Work preferences
        updateWorkPreference(baseUrl, cookies, freelanceId);
    } else if (rand < 0.33) {
        // 1% - Education
        addEducation(baseUrl, cookies, freelanceId);
    } else if (rand < 0.34) {
        // 1% - Bank info
        updateBankInfo(baseUrl, cookies, freelanceId);
    } else if (rand < 0.35) {
        // 1% - Documents (minimal for performance)
        addDocuments(baseUrl, cookies, freelanceId);
    }
    // Skip ICAP for stress testing
    
    // Job scenarios (65% of traffic - heavy job search focus)
    else if (rand < 0.55) {
        // 20% - Find work dashboard
        findWorkLanding(baseUrl, cookies);
    } else if (rand < 0.80) {
        // 25% - Job search (very heavy load)
        searchJobs(baseUrl, cookies);
    } else if (rand < 0.92) {
        // 12% - Job info
        getJobInfo(baseUrl, cookies);
    } else if (rand < 0.97) {
        // 5% - Apply for job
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
        [`summary_phase4_750vu_${timestamp}.html`]: htmlReport(data),
        stdout: textSummary(data, { indent: " ", enableColors: true }),
    };
}