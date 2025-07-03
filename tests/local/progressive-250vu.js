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

// Phase 2: 250 VUs Local Test with All Scenarios
export const options = {
    stages: [
        { duration: '3m', target: 250 },   // Ramp up to 250 VUs
        { duration: '5m', target: 250 },   // Stay at 250 VUs
        { duration: '2m', target: 0 },     // Ramp down
    ],
    
    thresholds: {
        http_req_duration: ['p(95)<6000'],  // Slightly relaxed for higher load
        http_req_failed: ['rate<0.15'],
        'failed_assertions': ['count<50'],
    },
    
    // Extended timeouts for higher load
    setupTimeout: '90s',
    teardownTimeout: '45s',
    
    // Tags for organization
    tags: {
        testType: 'progressive-local',
        phase: '2',
        targetVUs: '250',
        environment: 'local',
    },
};

const cookies = getCookies(sessionId);

export default function() {
    // Comprehensive scenario execution for 250 VUs
    const rand = Math.random();
    
    // Profile scenarios (55% of traffic - slightly reduced for higher load)
    if (rand < 0.12) {
        // 12% - Core profile operations
        userProfileLanding(baseUrl, cookies);
    } else if (rand < 0.22) {
        // 10% - Profile updates
        updatePositionTitle(baseUrl, cookies, userId);
    } else if (rand < 0.27) {
        // 5% - Photo upload
        uploadPhoto(baseUrl, cookies);
    } else if (rand < 0.32) {
        // 5% - Public view
        seePublicView(baseUrl, cookies, freelanceId);
    } else if (rand < 0.37) {
        // 5% - Profile overview
        updateProfileOverview(baseUrl, cookies, userId);
    } else if (rand < 0.42) {
        // 5% - Language management
        manageLanguage(baseUrl, cookies, freelanceId);
    } else if (rand < 0.47) {
        // 5% - Work preferences
        updateWorkPreference(baseUrl, cookies, freelanceId);
    } else if (rand < 0.50) {
        // 3% - Education
        addEducation(baseUrl, cookies, freelanceId);
    } else if (rand < 0.52) {
        // 2% - Bank info
        updateBankInfo(baseUrl, cookies, freelanceId);
    } else if (rand < 0.54) {
        // 2% - Documents
        addDocuments(baseUrl, cookies, freelanceId);
    } else if (rand < 0.55) {
        // 1% - Save to ICAP
        saveToICAP(baseUrl, cookies, freelanceId);
    }
    
    // Job scenarios (45% of traffic - increased for higher load)
    else if (rand < 0.72) {
        // 17% - Find work dashboard
        findWorkLanding(baseUrl, cookies);
    } else if (rand < 0.87) {
        // 15% - Job search
        searchJobs(baseUrl, cookies);
    } else if (rand < 0.95) {
        // 8% - Job info
        getJobInfo(baseUrl, cookies);
    } else if (rand < 0.98) {
        // 3% - Apply for job
        applyJob(baseUrl, cookies);
    } else {
        // 2% - Save job
        saveJob(baseUrl, cookies);
    }
}

// Custom handleSummary that creates directory if needed
export function handleSummary(data) {
    const timestamp = getTimestamp();
    
    return {
        [`summary_phase2_250vu_${timestamp}.html`]: htmlReport(data),
        stdout: textSummary(data, { indent: " ", enableColors: true }),
    };
}