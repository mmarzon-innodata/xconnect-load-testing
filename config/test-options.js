import {
    userProfileVUs, searchJobsVUs, jobInfoVUs, applyJobVUs, saveJobVUs,
    uploadPhotoVUs, updateProfileVUs, publicViewVUs, profileOverviewVUs,
    languageVUs, workPreferenceVUs, educationVUs, bankInfoVUs,
    documentsVUs, saveICAPVUs, findWorkVUs
} from './base-config.js';

// Export the test configuration
export const options = {
    // Global thresholds
    thresholds: {
        http_req_duration: ['p(95)<5000'], // 95% of requests should complete within 5s
        http_req_failed: ['rate<0.1'],    // Less than 10% of requests should fail
        'failed_assertions': ['count<10'], // Allow some failed assertions
    },
    // Scenarios configuration matching JMeter ThreadGroups
    scenarios: {
        userProfile: {
            executor: 'ramping-vus',
            startVUs: 0,
            stages: [
                { duration: '10s', target: userProfileVUs },
                { duration: '30s', target: userProfileVUs },
                { duration: '5s', target: 0 },   // Ramp down to 0 VUs
            ],
            gracefulRampDown: '5s',
            exec: 'userProfileLanding',
        },
        updateProfile: {
            executor: 'constant-vus',
            vus: updateProfileVUs,
            duration: '30s',
            exec: 'updatePositionTitle',
        },
        uploadPhoto: {
            executor: 'constant-vus',
            vus: uploadPhotoVUs,
            duration: '30s',
            exec: 'uploadPhoto',
        },
        publicView: {
            executor: 'constant-vus',
            vus: publicViewVUs,
            duration: '30s',
            exec: 'seePublicView',
        },
        profileOverview: {
            executor: 'constant-vus',
            vus: profileOverviewVUs, 
            duration: '30s',
            exec: 'updateProfileOverview',
        },
        language: {
            executor: 'constant-vus',
            vus: languageVUs,
            duration: '30s',
            exec: 'manageLanguage',
        },
        workPreference: {
            executor: 'constant-vus',
            vus: workPreferenceVUs,
            duration: '30s',
            exec: 'updateWorkPreference',
        },
        education: {
            executor: 'constant-vus',
            vus: educationVUs,
            duration: '30s',
            exec: 'addEducation',
        },
        bankInfo: {
            executor: 'constant-vus',
            vus: bankInfoVUs,
            duration: '30s',
            exec: 'updateBankInfo',
        },
        documents: {
            executor: 'constant-vus',
            vus: documentsVUs,
            duration: '30s',
            exec: 'addDocuments',
        },
        saveICAP: {
            executor: 'constant-vus',
            vus: saveICAPVUs,
            duration: '30s',
            exec: 'saveToICAP',
        },
        findWork: {
            executor: 'constant-vus',
            vus: findWorkVUs,
            duration: '30s',
            exec: 'findWorkLanding',
        },
        searchJobs: {
            executor: 'ramping-vus',
            startVUs: 0,
            stages: [
                { duration: '10s', target: searchJobsVUs },
                { duration: '30s', target: searchJobsVUs },
                { duration: '5s', target: 0 },   // Ramp down to 0 VUs
            ],
            gracefulRampDown: '5s',
            exec: 'searchJobs',
        },
        jobInfo: {
            executor: 'ramping-vus',
            startVUs: 0,
            stages: [
                { duration: '10s', target: jobInfoVUs },
                { duration: '30s', target: jobInfoVUs },
                { duration: '5s', target: 0 },   // Ramp down to 0 VUs
            ],
            gracefulRampDown: '5s',
            exec: 'getJobInfo',
        },
        applyJob: {
            executor: 'constant-vus',
            vus: applyJobVUs,
            duration: '30s',
            exec: 'applyJob',
        },
        saveJob: {
            executor: 'constant-vus',
            vus: saveJobVUs,
            duration: '30s',
            exec: 'saveJob',
        },
    },
};