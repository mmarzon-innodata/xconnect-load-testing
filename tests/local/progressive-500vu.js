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

// Profile scenario execution function
function executeProfileScenario() {
    const profileRand = Math.random();
    
    if (profileRand < 0.22) {
        // 22% - Core profile operations
        userProfileLanding(baseUrl, cookies);
    } else if (profileRand < 0.40) {
        // 18% - Profile updates
        updatePositionTitle(baseUrl, cookies, userId);
    } else if (profileRand < 0.51) {
        // 11% - Photo upload
        uploadPhoto(baseUrl, cookies);
    } else if (profileRand < 0.62) {
        // 11% - Public view
        seePublicView(baseUrl, cookies, freelanceId);
    } else if (profileRand < 0.71) {
        // 9% - Profile overview
        updateProfileOverview(baseUrl, cookies, userId);
    } else if (profileRand < 0.80) {
        // 9% - Language management
        manageLanguage(baseUrl, cookies, freelanceId);
    } else if (profileRand < 0.89) {
        // 9% - Work preferences
        updateWorkPreference(baseUrl, cookies, freelanceId);
    } else if (profileRand < 0.93) {
        // 4% - Education
        addEducation(baseUrl, cookies, freelanceId);
    } else if (profileRand < 0.97) {
        // 4% - Bank info
        updateBankInfo(baseUrl, cookies, freelanceId);
    } else if (profileRand < 0.99) {
        // 2% - Documents
        addDocuments(baseUrl, cookies, freelanceId);
    } else {
        // 1% - Save to ICAP
        saveToICAP(baseUrl, cookies, freelanceId);
    }
}

// Job scenario execution function
function executeJobScenario() {
    const jobRand = Math.random();
    
    if (jobRand < 0.36) {
        // 36% - Find work dashboard
        findWorkLanding(baseUrl, cookies);
    } else if (jobRand < 0.69) {
        // 33% - Job search (increased for job-heavy load)
        searchJobs(baseUrl, cookies);
    } else if (jobRand < 0.87) {
        // 18% - Job info
        getJobInfo(baseUrl, cookies);
    } else if (jobRand < 0.94) {
        // 7% - Apply for job
        applyJob(baseUrl, cookies);
    } else {
        // 6% - Save job
        saveJob(baseUrl, cookies);
    }
}

export default function() {
    // Phase 3: 500 VUs - Job-heavy load (45% Profile, 55% Jobs)
    const rand = Math.random();
    
    if (rand < 0.45) {
        // 45% - Profile scenarios
        executeProfileScenario();
    } else {
        // 55% - Job scenarios
        executeJobScenario();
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