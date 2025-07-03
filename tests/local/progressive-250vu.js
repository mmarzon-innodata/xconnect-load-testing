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

// Profile scenario execution function
function executeProfileScenario() {
    const profileRand = Math.random();
    
    if (profileRand < 0.22) {
        // 22% - Core profile operations
        userProfileLanding(baseUrl, cookies);
    } else if (profileRand < 0.40) {
        // 18% - Profile updates
        updatePositionTitle(baseUrl, cookies, userId);
    } else if (profileRand < 0.49) {
        // 9% - Photo upload
        uploadPhoto(baseUrl, cookies);
    } else if (profileRand < 0.58) {
        // 9% - Public view
        seePublicView(baseUrl, cookies, freelanceId);
    } else if (profileRand < 0.67) {
        // 9% - Profile overview
        updateProfileOverview(baseUrl, cookies, userId);
    } else if (profileRand < 0.76) {
        // 9% - Language management
        manageLanguage(baseUrl, cookies, freelanceId);
    } else if (profileRand < 0.85) {
        // 9% - Work preferences
        updateWorkPreference(baseUrl, cookies, freelanceId);
    } else if (profileRand < 0.90) {
        // 5% - Education
        addEducation(baseUrl, cookies, freelanceId);
    } else if (profileRand < 0.95) {
        // 5% - Bank info
        updateBankInfo(baseUrl, cookies, freelanceId);
    } else if (profileRand < 0.98) {
        // 3% - Documents
        addDocuments(baseUrl, cookies, freelanceId);
    } else {
        // 2% - Save to ICAP
        saveToICAP(baseUrl, cookies, freelanceId);
    }
}

// Job scenario execution function
function executeJobScenario() {
    const jobRand = Math.random();
    
    if (jobRand < 0.38) {
        // 38% - Find work dashboard
        findWorkLanding(baseUrl, cookies);
    } else if (jobRand < 0.71) {
        // 33% - Job search
        searchJobs(baseUrl, cookies);
    } else if (jobRand < 0.89) {
        // 18% - Job info
        getJobInfo(baseUrl, cookies);
    } else if (jobRand < 0.95) {
        // 6% - Apply for job
        applyJob(baseUrl, cookies);
    } else {
        // 5% - Save job
        saveJob(baseUrl, cookies);
    }
}

export default function() {
    // Phase 2: 250 VUs - Moderate load (55% Profile, 45% Jobs)
    const rand = Math.random();
    
    if (rand < 0.55) {
        // 55% - Profile scenarios
        executeProfileScenario();
    } else {
        // 45% - Job scenarios
        executeJobScenario();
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