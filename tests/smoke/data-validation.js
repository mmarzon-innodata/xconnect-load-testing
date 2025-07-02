import { baseUrl, userId, freelanceId, sessionId } from '../../config/base-config.js';
import { getCookies } from '../../utils/session.js';
import { handleSummary } from '../../utils/reporting.js';
import { searchTerms, jobs, validateTestData } from '../../utils/data-loader.js';

// Data validation smoke test
export const options = {
    vus: 1,
    iterations: 1,
    thresholds: {
        http_req_duration: ['p(95)<3000'],
        http_req_failed: ['rate<0.05'],
    },
};

const cookies = getCookies(sessionId);

export default function() {
    // Validate test data is loaded correctly
    validateTestData();
    
    // Test that we can access the data
    console.log('=== Data Access Test ===');
    
    // Test search terms
    if (searchTerms.length > 0) {
        const randomSearchTerm = searchTerms[Math.floor(Math.random() * searchTerms.length)];
        console.log(`✅ Random search term: "${randomSearchTerm}"`);
    } else {
        console.error('❌ No search terms available');
    }
    
    // Test job IDs
    if (jobs.length > 0) {
        const randomJobId = jobs[Math.floor(Math.random() * jobs.length)];
        console.log(`✅ Random job ID: "${randomJobId}"`);
    } else {
        console.error('❌ No job IDs available');
    }
    
    console.log('========================');
}

export { handleSummary };