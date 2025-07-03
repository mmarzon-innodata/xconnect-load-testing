// Global parameters (same as JMeter)
export const baseUrl = 'https://innodatax.innodata.com/';
export const userId = __ENV.USER_ID || '49223';
export const freelanceId = __ENV.FREELANCER_ID || '37168';
export const sessionId = __ENV.SESSION_ID || '77e88756dd01c329469053907a752b20';

// Define ramping VUS for expected load for specific scenarios
export const userProfileVUs = 10;
export const searchJobsVUs = 10;
export const jobInfoVUs = 10;

// Define constant VUs for other scenarios
export const applyJobVUs = 1;
export const saveJobVUs = 1;
export const uploadPhotoVUs = 1;
export const updateProfileVUs = 1;
export const publicViewVUs = 1;
export const profileOverviewVUs = 1;
export const languageVUs = 1;
export const workPreferenceVUs = 1;
export const educationVUs = 1;
export const bankInfoVUs = 1;
export const documentsVUs = 1;
export const saveICAPVUs = 1;
export const findWorkVUs = 1;