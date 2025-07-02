import { baseUrl, userId, freelanceId, sessionId } from '../../config/base-config.js';
import { options } from '../../config/test-options.js';
import { getCookies } from '../../utils/session.js';
import { handleSummary } from '../../utils/reporting.js';

// Import all scenario functions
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

import {
    findWorkLanding,
    searchJobs,
    getJobInfo,
    applyJob,
    saveJob
} from '../../utils/scenarios/job-scenarios.js';

// Session cookies
const cookies = getCookies(sessionId);

// Export the test configuration
export { options, handleSummary };

// Wrapper functions for scenarios
export function userProfileLandingWrapper() {
    userProfileLanding(baseUrl, cookies);
}

export function updatePositionTitleWrapper() {
    updatePositionTitle(baseUrl, cookies, userId);
}

export function uploadPhotoWrapper() {
    uploadPhoto(baseUrl, cookies);
}

export function seePublicViewWrapper() {
    seePublicView(baseUrl, cookies, freelanceId);
}

export function updateProfileOverviewWrapper() {
    updateProfileOverview(baseUrl, cookies, userId);
}

export function manageLanguageWrapper() {
    manageLanguage(baseUrl, cookies, freelanceId);
}

export function updateWorkPreferenceWrapper() {
    updateWorkPreference(baseUrl, cookies, freelanceId);
}

export function addEducationWrapper() {
    addEducation(baseUrl, cookies, freelanceId);
}

export function updateBankInfoWrapper() {
    updateBankInfo(baseUrl, cookies, freelanceId);
}

export function addDocumentsWrapper() {
    addDocuments(baseUrl, cookies, freelanceId);
}

export function saveToICAPWrapper() {
    saveToICAP(baseUrl, cookies, freelanceId);
}

export function findWorkLandingWrapper() {
    findWorkLanding(baseUrl, cookies);
}

export function searchJobsWrapper() {
    searchJobs(baseUrl, cookies);
}

export function getJobInfoWrapper() {
    getJobInfo(baseUrl, cookies);
}

export function applyJobWrapper() {
    applyJob(baseUrl, cookies);
}

export function saveJobWrapper() {
    saveJob(baseUrl, cookies);
}

// Define default function that will be executed when no specific scenario is chosen
export default function() {
    // Check for the K6_SCENARIO environment variable to determine which scenario to run
    const scenarioName = __ENV.K6_SCENARIO || 'userProfile';
    
    // Map scenario names to their respective functions
    const scenarioMap = {
        'userProfile': userProfileLandingWrapper,
        'updateProfile': updatePositionTitleWrapper,
        'uploadPhoto': uploadPhotoWrapper,
        'publicView': seePublicViewWrapper,
        'profileOverview': updateProfileOverviewWrapper,
        'language': manageLanguageWrapper,
        'workPreference': updateWorkPreferenceWrapper,
        'education': addEducationWrapper,
        'bankInfo': updateBankInfoWrapper,
        'documents': addDocumentsWrapper,
        'saveICAP': saveToICAPWrapper,
        'findWork': findWorkLandingWrapper,
        'searchJobs': searchJobsWrapper,
        'jobInfo': getJobInfoWrapper,
        'applyJob': applyJobWrapper,
        'saveJob': saveJobWrapper
    };
    
    // Execute the selected scenario function
    const scenarioFunction = scenarioMap[scenarioName];
    if (scenarioFunction) {
        console.log(`Executing scenario: ${scenarioName}`);
        scenarioFunction();
    } else {
        console.error(`Unknown scenario: ${scenarioName}, falling back to userProfile`);
        userProfileLandingWrapper();
    }
}