// Progressive load configuration for cloud testing
// Uses base-config.js as foundation and scales VUs progressively

import { baseUrl, userId, freelanceId, sessionId } from './base-config.js';

// Export base configuration
export { baseUrl, userId, freelanceId, sessionId };

// Progressive VU multipliers for each test phase
export const progressiveMultipliers = {
    phase1: 1,    // 100 VUs (base allocation)
    phase2: 2.5,  // 250 VUs (2.5x base)
    phase3: 5,    // 500 VUs (5x base)
    phase4: 7.5,  // 750 VUs (7.5x base)
    phase5: 10    // 1000 VUs (10x base)
};

// Calculate VUs for each phase based on base config
function calculateVUs(baseVUs, multiplier) {
    return Math.round(baseVUs * multiplier);
}

// Phase 1: 100 VUs (base allocation from base-config.js)
export const phase1VUs = {
    userProfileVUs: 1,
    searchJobsVUs: 1,
    jobInfoVUs: 1,
    applyJobVUs: 1,
    saveJobVUs: 1,
    uploadPhotoVUs: 1,
    updateProfileVUs: 1,
    publicViewVUs: 1,
    profileOverviewVUs: 1,
    languageVUs: 1,
    workPreferenceVUs: 1,
    educationVUs: 1,
    bankInfoVUs: 1,
    documentsVUs: 1,
    saveICAPVUs: 1,
    findWorkVUs: 1
};

// Phase 2: 250 VUs
export const phase2VUs = {
    userProfileVUs: calculateVUs(phase1VUs.userProfileVUs, progressiveMultipliers.phase2),
    searchJobsVUs: calculateVUs(phase1VUs.searchJobsVUs, progressiveMultipliers.phase2),
    jobInfoVUs: calculateVUs(phase1VUs.jobInfoVUs, progressiveMultipliers.phase2),
    applyJobVUs: calculateVUs(phase1VUs.applyJobVUs, progressiveMultipliers.phase2),
    saveJobVUs: calculateVUs(phase1VUs.saveJobVUs, progressiveMultipliers.phase2),
    uploadPhotoVUs: calculateVUs(phase1VUs.uploadPhotoVUs, progressiveMultipliers.phase2),
    updateProfileVUs: calculateVUs(phase1VUs.updateProfileVUs, progressiveMultipliers.phase2),
    publicViewVUs: calculateVUs(phase1VUs.publicViewVUs, progressiveMultipliers.phase2),
    profileOverviewVUs: calculateVUs(phase1VUs.profileOverviewVUs, progressiveMultipliers.phase2),
    languageVUs: calculateVUs(phase1VUs.languageVUs, progressiveMultipliers.phase2),
    workPreferenceVUs: calculateVUs(phase1VUs.workPreferenceVUs, progressiveMultipliers.phase2),
    educationVUs: calculateVUs(phase1VUs.educationVUs, progressiveMultipliers.phase2),
    bankInfoVUs: calculateVUs(phase1VUs.bankInfoVUs, progressiveMultipliers.phase2),
    documentsVUs: calculateVUs(phase1VUs.documentsVUs, progressiveMultipliers.phase2),
    saveICAPVUs: calculateVUs(phase1VUs.saveICAPVUs, progressiveMultipliers.phase2),
    findWorkVUs: calculateVUs(phase1VUs.findWorkVUs, progressiveMultipliers.phase2)
};

// Phase 3: 500 VUs
export const phase3VUs = {
    userProfileVUs: calculateVUs(phase1VUs.userProfileVUs, progressiveMultipliers.phase3),
    searchJobsVUs: calculateVUs(phase1VUs.searchJobsVUs, progressiveMultipliers.phase3),
    jobInfoVUs: calculateVUs(phase1VUs.jobInfoVUs, progressiveMultipliers.phase3),
    applyJobVUs: calculateVUs(phase1VUs.applyJobVUs, progressiveMultipliers.phase3),
    saveJobVUs: calculateVUs(phase1VUs.saveJobVUs, progressiveMultipliers.phase3),
    uploadPhotoVUs: calculateVUs(phase1VUs.uploadPhotoVUs, progressiveMultipliers.phase3),
    updateProfileVUs: calculateVUs(phase1VUs.updateProfileVUs, progressiveMultipliers.phase3),
    publicViewVUs: calculateVUs(phase1VUs.publicViewVUs, progressiveMultipliers.phase3),
    profileOverviewVUs: calculateVUs(phase1VUs.profileOverviewVUs, progressiveMultipliers.phase3),
    languageVUs: calculateVUs(phase1VUs.languageVUs, progressiveMultipliers.phase3),
    workPreferenceVUs: calculateVUs(phase1VUs.workPreferenceVUs, progressiveMultipliers.phase3),
    educationVUs: calculateVUs(phase1VUs.educationVUs, progressiveMultipliers.phase3),
    bankInfoVUs: calculateVUs(phase1VUs.bankInfoVUs, progressiveMultipliers.phase3),
    documentsVUs: calculateVUs(phase1VUs.documentsVUs, progressiveMultipliers.phase3),
    saveICAPVUs: calculateVUs(phase1VUs.saveICAPVUs, progressiveMultipliers.phase3),
    findWorkVUs: calculateVUs(phase1VUs.findWorkVUs, progressiveMultipliers.phase3)
};

// Phase 4: 750 VUs
export const phase4VUs = {
    userProfileVUs: calculateVUs(phase1VUs.userProfileVUs, progressiveMultipliers.phase4),
    searchJobsVUs: calculateVUs(phase1VUs.searchJobsVUs, progressiveMultipliers.phase4),
    jobInfoVUs: calculateVUs(phase1VUs.jobInfoVUs, progressiveMultipliers.phase4),
    applyJobVUs: calculateVUs(phase1VUs.applyJobVUs, progressiveMultipliers.phase4),
    saveJobVUs: calculateVUs(phase1VUs.saveJobVUs, progressiveMultipliers.phase4),
    uploadPhotoVUs: calculateVUs(phase1VUs.uploadPhotoVUs, progressiveMultipliers.phase4),
    updateProfileVUs: calculateVUs(phase1VUs.updateProfileVUs, progressiveMultipliers.phase4),
    publicViewVUs: calculateVUs(phase1VUs.publicViewVUs, progressiveMultipliers.phase4),
    profileOverviewVUs: calculateVUs(phase1VUs.profileOverviewVUs, progressiveMultipliers.phase4),
    languageVUs: calculateVUs(phase1VUs.languageVUs, progressiveMultipliers.phase4),
    workPreferenceVUs: calculateVUs(phase1VUs.workPreferenceVUs, progressiveMultipliers.phase4),
    educationVUs: calculateVUs(phase1VUs.educationVUs, progressiveMultipliers.phase4),
    bankInfoVUs: calculateVUs(phase1VUs.bankInfoVUs, progressiveMultipliers.phase4),
    documentsVUs: calculateVUs(phase1VUs.documentsVUs, progressiveMultipliers.phase4),
    saveICAPVUs: calculateVUs(phase1VUs.saveICAPVUs, progressiveMultipliers.phase4),
    findWorkVUs: calculateVUs(phase1VUs.findWorkVUs, progressiveMultipliers.phase4)
};

// Phase 5: 1000 VUs
export const phase5VUs = {
    userProfileVUs: calculateVUs(phase1VUs.userProfileVUs, progressiveMultipliers.phase5),
    searchJobsVUs: calculateVUs(phase1VUs.searchJobsVUs, progressiveMultipliers.phase5),
    jobInfoVUs: calculateVUs(phase1VUs.jobInfoVUs, progressiveMultipliers.phase5),
    applyJobVUs: calculateVUs(phase1VUs.applyJobVUs, progressiveMultipliers.phase5),
    saveJobVUs: calculateVUs(phase1VUs.saveJobVUs, progressiveMultipliers.phase5),
    uploadPhotoVUs: calculateVUs(phase1VUs.uploadPhotoVUs, progressiveMultipliers.phase5),
    updateProfileVUs: calculateVUs(phase1VUs.updateProfileVUs, progressiveMultipliers.phase5),
    publicViewVUs: calculateVUs(phase1VUs.publicViewVUs, progressiveMultipliers.phase5),
    profileOverviewVUs: calculateVUs(phase1VUs.profileOverviewVUs, progressiveMultipliers.phase5),
    languageVUs: calculateVUs(phase1VUs.languageVUs, progressiveMultipliers.phase5),
    workPreferenceVUs: calculateVUs(phase1VUs.workPreferenceVUs, progressiveMultipliers.phase5),
    educationVUs: calculateVUs(phase1VUs.educationVUs, progressiveMultipliers.phase5),
    bankInfoVUs: calculateVUs(phase1VUs.bankInfoVUs, progressiveMultipliers.phase5),
    documentsVUs: calculateVUs(phase1VUs.documentsVUs, progressiveMultipliers.phase5),
    saveICAPVUs: calculateVUs(phase1VUs.saveICAPVUs, progressiveMultipliers.phase5),
    findWorkVUs: calculateVUs(phase1VUs.findWorkVUs, progressiveMultipliers.phase5)
};

// Export current phase VUs based on environment variable
export function getCurrentPhaseVUs() {
    const phase = __ENV.TEST_PHASE || 'phase1';
    
    switch(phase) {
        case 'phase1': return phase1VUs;
        case 'phase2': return phase2VUs;
        case 'phase3': return phase3VUs;
        case 'phase4': return phase4VUs;
        case 'phase5': return phase5VUs;
        default: return phase1VUs;
    }
}

// Get total VUs for current phase
export function getTotalVUs() {
    const phaseVUs = getCurrentPhaseVUs();
    return Object.values(phaseVUs).reduce((sum, vus) => sum + vus, 0);
}