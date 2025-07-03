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

// Phase 1: 100 VUs Local Test with All Scenarios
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
        testType: 'progressive-local',
        phase: '1',
        targetVUs: '100',
        environment: 'local',
    },
};

const cookies = getCookies(sessionId);

export default function() {
    // Comprehensive scenario execution for 100 VUs
    const rand = Math.random();
    
    // Profile scenarios (60% of traffic)
    if (rand < 0.15) {
        // 15% - Core profile operations
        userProfileLanding(baseUrl, cookies);
    } else if (rand < 0.25) {
        // 10% - Profile updates
        updatePositionTitle(baseUrl, cookies, userId);
    } else if (rand < 0.30) {
        // 5% - Photo upload
        uploadPhoto(baseUrl, cookies);
    } else if (rand < 0.35) {
        // 5% - Public view
        seePublicView(baseUrl, cookies, freelanceId);
    } else if (rand < 0.40) {
        // 5% - Profile overview
        updateProfileOverview(baseUrl, cookies, userId);
    } else if (rand < 0.45) {
        // 5% - Language management
        manageLanguage(baseUrl, cookies, freelanceId);
    } else if (rand < 0.50) {
        // 5% - Work preferences
        updateWorkPreference(baseUrl, cookies, freelanceId);
    } else if (rand < 0.53) {
        // 3% - Education
        addEducation(baseUrl, cookies, freelanceId);
    } else if (rand < 0.56) {
        // 3% - Bank info
        updateBankInfo(baseUrl, cookies, freelanceId);
    } else if (rand < 0.58) {
        // 2% - Documents
        addDocuments(baseUrl, cookies, freelanceId);
    } else if (rand < 0.60) {
        // 2% - Save to ICAP
        saveToICAP(baseUrl, cookies, freelanceId);
    }
    
    // Job scenarios (40% of traffic)
    else if (rand < 0.75) {
        // 15% - Find work dashboard
        findWorkLanding(baseUrl, cookies);
    } else if (rand < 0.88) {
        // 13% - Job search
        searchJobs(baseUrl, cookies);
    } else if (rand < 0.95) {
        // 7% - Job info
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
        [`summary_phase1_100vu_${timestamp}.html`]: htmlReport(data),
        stdout: textSummary(data, { indent: " ", enableColors: true }),
    };
}