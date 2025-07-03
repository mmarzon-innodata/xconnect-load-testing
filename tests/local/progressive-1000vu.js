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

// Profile scenario execution function (minimal for maximum load)
function executeProfileScenario() {
    const profileRand = Math.random();
    
    if (profileRand < 0.20) {
        // 20% - Core profile operations
        userProfileLanding(baseUrl, cookies);
    } else if (profileRand < 0.40) {
        // 20% - Profile updates
        updatePositionTitle(baseUrl, cookies, userId);
    } else if (profileRand < 0.50) {
        // 10% - Photo upload
        uploadPhoto(baseUrl, cookies);
    } else if (profileRand < 0.60) {
        // 10% - Public view
        seePublicView(baseUrl, cookies, freelanceId);
    } else if (profileRand < 0.70) {
        // 10% - Profile overview
        updateProfileOverview(baseUrl, cookies, userId);
    } else if (profileRand < 0.80) {
        // 10% - Language management
        manageLanguage(baseUrl, cookies, freelanceId);
    } else if (profileRand < 0.90) {
        // 10% - Work preferences
        updateWorkPreference(baseUrl, cookies, freelanceId);
    } else if (profileRand < 0.93) {
        // 3% - Education
        addEducation(baseUrl, cookies, freelanceId);
    } else if (profileRand < 0.96) {
        // 3% - Bank info
        updateBankInfo(baseUrl, cookies, freelanceId);
    } else if (profileRand < 0.98) {
        // 2% - Documents (very minimal)
        addDocuments(baseUrl, cookies, freelanceId);
    } else {
        // 2% - Save to ICAP
        saveToICAP(baseUrl, cookies, freelanceId);
    }
}

// Job scenario execution function (maximum job search stress)
function executeJobScenario() {
    const jobRand = Math.random();
    
    if (jobRand < 0.29) {
        // 29% - Find work dashboard
        findWorkLanding(baseUrl, cookies);
    } else if (jobRand < 0.71) {
        // 42% - Job search (maximum load)
        searchJobs(baseUrl, cookies);
    } else if (jobRand < 0.90) {
        // 19% - Job info
        getJobInfo(baseUrl, cookies);
    } else if (jobRand < 0.96) {
        // 6% - Apply for job
        applyJob(baseUrl, cookies);
    } else {
        // 4% - Save job
        saveJob(baseUrl, cookies);
    }
}

export default function() {
    // Phase 5: 1000 VUs - Maximum stress test (30% Profile, 70% Jobs)
    const rand = Math.random();
    
    if (rand < 0.30) {
        // 30% - Profile scenarios (minimal for maximum load)
        executeProfileScenario();
    } else {
        // 70% - Job scenarios (maximum job search stress)
        executeJobScenario();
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