import { baseUrl, userId, freelanceId, sessionId } from '../../config/base-config.js';
import { getCookies } from '../../utils/session.js';
import { handleSummary } from '../../utils/reporting.js';
import { userProfileLanding } from '../../utils/scenarios/profile-scenarios.js';
import { findWorkLanding } from '../../utils/scenarios/job-scenarios.js';

// Smoke test configuration - minimal load
export const options = {
    vus: 1,
    duration: '30s',
    thresholds: {
        http_req_duration: ['p(95)<3000'],
        http_req_failed: ['rate<0.05'],
    },
};

const cookies = getCookies(sessionId);

export default function() {
    // Basic smoke tests - just verify core functionality works
    userProfileLanding(baseUrl, cookies);
    findWorkLanding(baseUrl, cookies);
}

export { handleSummary };