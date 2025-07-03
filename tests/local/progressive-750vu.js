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

// Profile scenario execution function (reduced for stress testing)
function executeProfileScenario() {
    const profileRand = Math.random();
    
    if (profileRand < 0.23) {
        // 23% - Core profile operations
        userProfileLanding(baseUrl, cookies);
    } else if (profileRand < 0.43) {
        // 20% - Profile updates
        updatePositionTitle(baseUrl, cookies, userId);
    } else if (profileRand < 0.54) {
        // 11% - Photo upload
        uploadPhoto(baseUrl, cookies);
    } else if (profileRand < 0.65) {
        // 11% - Public view
        seePublicView(baseUrl, cookies, freelanceId);
    } else if (profileRand < 0.74) {
        // 9% - Profile overview
        updateProfileOverview(baseUrl, cookies, userId);
    } else if (profileRand < 0.83) {
        // 9% - Language management
        manageLanguage(baseUrl, cookies, freelanceId);
    } else if (profileRand < 0.92) {
        // 9% - Work preferences
        updateWorkPreference(baseUrl, cookies, freelanceId);
    } else if (profileRand < 0.95) {
        // 3% - Education
        addEducation(baseUrl, cookies, freelanceId);
    } else if (profileRand < 0.98) {
        // 3% - Bank info
        updateBankInfo(baseUrl, cookies, freelanceId);
    } else if (profileRand < 0.99) {
        // 1% - Documents (minimal for performance)
        addDocuments(baseUrl, cookies, freelanceId);
    } else {
        // 1% - Save to ICAP
        saveToICAP(baseUrl, cookies, freelanceId);
    }
}

// Job scenario execution function (search-heavy for stress testing)
function executeJobScenario() {
    const jobRand = Math.random();
    
    if (jobRand < 0.31) {
        // 31% - Find work dashboard
        findWorkLanding(baseUrl, cookies);
    } else if (jobRand < 0.69) {
        // 38% - Job search (very heavy load)
        searchJobs(baseUrl, cookies);
    } else if (jobRand < 0.87) {
        // 18% - Job info
        getJobInfo(baseUrl, cookies);
    } else if (jobRand < 0.95) {
        // 8% - Apply for job
        applyJob(baseUrl, cookies);
    } else {
        // 5% - Save job
        saveJob(baseUrl, cookies);
    }
}

export default function() {
    // Phase 4: 750 VUs - Search-heavy stress test (35% Profile, 65% Jobs)
    const rand = Math.random();
    
    if (rand < 0.35) {
        // 35% - Profile scenarios (reduced for stress testing)
        executeProfileScenario();
    } else {
        // 65% - Job scenarios (heavy job search focus)
        executeJobScenario();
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