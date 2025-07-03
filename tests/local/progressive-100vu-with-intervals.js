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

// Import all job scenarios
import {
    findWorkLanding,
    searchJobs,
    getJobInfo,
    applyJob,
    saveJob
} from '../../utils/scenarios/job-scenarios.js';

// Phase 1: 100 VUs Local Test with All Scenarios + Intervals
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
        testType: 'progressive-local-intervals',
        phase: '1',
        targetVUs: '100',
        environment: 'local',
    },
};

const cookies = getCookies(sessionId);

// Profile scenario execution function
function executeProfileScenario() {
    const profileRand = Math.random();
    
    if (profileRand < 0.25) {
        // 25% - Core profile operations
        userProfileLanding(baseUrl, cookies);
    } else if (profileRand < 0.42) {
        // 17% - Profile updates
        updatePositionTitle(baseUrl, cookies, userId);
    } else if (profileRand < 0.50) {
        // 8% - Photo upload
        uploadPhoto(baseUrl, cookies);
    } else if (profileRand < 0.58) {
        // 8% - Public view
        seePublicView(baseUrl, cookies, freelanceId);
    } else if (profileRand < 0.67) {
        // 9% - Profile overview
        updateProfileOverview(baseUrl, cookies, userId);
    } else if (profileRand < 0.75) {
        // 8% - Language management
        manageLanguage(baseUrl, cookies, freelanceId);
    } else if (profileRand < 0.83) {
        // 8% - Work preferences
        updateWorkPreference(baseUrl, cookies, freelanceId);
    } else if (profileRand < 0.88) {
        // 5% - Education
        addEducation(baseUrl, cookies, freelanceId);
    } else if (profileRand < 0.93) {
        // 5% - Bank info
        updateBankInfo(baseUrl, cookies, freelanceId);
    } else if (profileRand < 0.97) {
        // 4% - Documents
        addDocuments(baseUrl, cookies, freelanceId);
    } else {
        // 3% - Save to ICAP
        saveToICAP(baseUrl, cookies, freelanceId);
    }
}

// Job scenario execution function
function executeJobScenario() {
    const jobRand = Math.random();
    
    if (jobRand < 0.38) {
        // 38% - Find work dashboard
        findWorkLanding(baseUrl, cookies);
    } else if (jobRand < 0.70) {
        // 32% - Job search
        searchJobs(baseUrl, cookies);
    } else if (jobRand < 0.88) {
        // 18% - Job info
        getJobInfo(baseUrl, cookies);
    } else if (jobRand < 0.95) {
        // 7% - Apply for job
        applyJob(baseUrl, cookies);
    } else {
        // 5% - Save job
        saveJob(baseUrl, cookies);
    }
}

export default function() {
    // Phase 1: 100 VUs - Balanced load (60% Profile, 40% Jobs)
    const rand = Math.random();
    
    if (rand < 0.60) {
        // 60% - Profile scenarios
        executeProfileScenario();
    } else {
        // 40% - Job scenarios
        executeJobScenario();
    }
    
    // ⭐ ADD INTERVAL HERE: 1-2 minutes between operations
    const intervalTime = Math.random() * 60 + 60; // Random between 60-120 seconds (1-2 minutes)
    sleep(intervalTime);
}

// Custom handleSummary that creates directory if needed
export function handleSummary(data) {
    const timestamp = getTimestamp();
    
    return {
        [`summary_phase1_100vu_intervals_${timestamp}.html`]: htmlReport(data),
        stdout: textSummary(data, { indent: " ", enableColors: true }),
    };
}