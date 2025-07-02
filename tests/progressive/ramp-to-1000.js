import { baseUrl, userId, freelanceId, sessionId } from '../../config/base-config.js';
import { getCookies } from '../../utils/session.js';
import { handleSummary } from '../../utils/reporting.js';
import { userProfileLanding, updatePositionTitle } from '../../utils/scenarios/profile-scenarios.js';
import { searchJobs, findWorkLanding } from '../../utils/scenarios/job-scenarios.js';
import { Counter, Rate, Trend, Gauge } from 'k6/metrics';

// Custom metrics for stage tracking
const stageMetrics = {
    stage250: new Counter('stage_250_requests'),
    stage500: new Counter('stage_500_requests'),
    stage750: new Counter('stage_750_requests'),
    stage1000: new Counter('stage_1000_requests'),
    currentStage: new Gauge('current_stage'),
    activeVUs: new Gauge('active_vus')
};

// Progressive load test configuration: 250 → 500 → 750 → 1000 VUs
export const options = {
    stages: [
        // Stage 1: Ramp to 250 VUs
        { duration: '3m', target: 250 },   // 3 minutes to reach 250 VUs
        { duration: '5m', target: 250 },   // Hold at 250 VUs for 5 minutes
        
        // Stage 2: Ramp to 500 VUs
        { duration: '2m', target: 500 },   // 2 minutes to reach 500 VUs
        { duration: '5m', target: 500 },   // Hold at 500 VUs for 5 minutes
        
        // Stage 3: Ramp to 750 VUs
        { duration: '2m', target: 750 },   // 2 minutes to reach 750 VUs
        { duration: '5m', target: 750 },   // Hold at 750 VUs for 5 minutes
        
        // Stage 4: Ramp to 1000 VUs
        { duration: '2m', target: 1000 },  // 2 minutes to reach 1000 VUs
        { duration: '10m', target: 1000 }, // Hold at 1000 VUs for 10 minutes
        
        // Ramp down
        { duration: '3m', target: 0 },     // 3 minutes to ramp down to 0
    ],
    
    // Relaxed thresholds for high load testing
    thresholds: {
        http_req_duration: [
            'p(95)<10000',  // 95% under 10s (relaxed for high load)
            'p(99)<15000'   // 99% under 15s
        ],
        http_req_failed: ['rate<0.2'],     // Less than 20% failure rate
        'failed_assertions': ['count<100'], // Allow more failed assertions
        
        // Stage-specific thresholds
        'stage_250_requests': ['count>0'],
        'stage_500_requests': ['count>0'],
        'stage_750_requests': ['count>0'],
        'stage_1000_requests': ['count>0'],
    },
    
    // Extended timeouts for high load
    setupTimeout: '120s',
    teardownTimeout: '60s',
};

const cookies = getCookies(sessionId);

// Function to determine current stage based on VU count and elapsed time
function getCurrentStage() {
    const currentVUs = __VU;
    const elapsedTime = new Date() - __ENV.START_TIME;
    const elapsedMinutes = elapsedTime / (1000 * 60);
    
    // Stage timing:
    // 0-8min: Stage 1 (250 VUs)
    // 8-15min: Stage 2 (500 VUs) 
    // 15-22min: Stage 3 (750 VUs)
    // 22-34min: Stage 4 (1000 VUs)
    
    if (elapsedMinutes <= 8) return 1;
    if (elapsedMinutes <= 15) return 2;
    if (elapsedMinutes <= 22) return 3;
    if (elapsedMinutes <= 34) return 4;
    return 5; // Ramp down
}

export default function() {
    const stage = getCurrentStage();
    const currentVUs = __VU;
    
    // Update stage metrics
    stageMetrics.currentStage.add(stage);
    stageMetrics.activeVUs.add(currentVUs);
    
    // Track requests per stage
    if (currentVUs <= 250) {
        stageMetrics.stage250.add(1);
    } else if (currentVUs <= 500) {
        stageMetrics.stage500.add(1);
    } else if (currentVUs <= 750) {
        stageMetrics.stage750.add(1);
    } else if (currentVUs <= 1000) {
        stageMetrics.stage1000.add(1);
    }
    
    // Log stage information (limited to avoid spam)
    if (__VU === 1 && __ITER % 10 === 0) {
        console.log(`Stage ${stage}: VU ${currentVUs}, Iteration ${__ITER}`);
    }
    
    // Execute different scenarios based on stage for variety
    const rand = Math.random();
    
    switch(stage) {
        case 1: // Stage 1: 250 VUs - Focus on profile operations
            if (rand < 0.6) {
                userProfileLanding(baseUrl, cookies);
            } else {
                updatePositionTitle(baseUrl, cookies, userId);
            }
            break;
            
        case 2: // Stage 2: 500 VUs - Mixed operations
            if (rand < 0.4) {
                userProfileLanding(baseUrl, cookies);
            } else if (rand < 0.7) {
                findWorkLanding(baseUrl, cookies);
            } else {
                searchJobs(baseUrl, cookies);
            }
            break;
            
        case 3: // Stage 3: 750 VUs - Heavy job searching
            if (rand < 0.3) {
                userProfileLanding(baseUrl, cookies);
            } else if (rand < 0.8) {
                searchJobs(baseUrl, cookies);
            } else {
                findWorkLanding(baseUrl, cookies);
            }
            break;
            
        case 4: // Stage 4: 1000 VUs - Maximum load mix
            if (rand < 0.25) {
                userProfileLanding(baseUrl, cookies);
            } else if (rand < 0.5) {
                findWorkLanding(baseUrl, cookies);
            } else if (rand < 0.8) {
                searchJobs(baseUrl, cookies);
            } else {
                updatePositionTitle(baseUrl, cookies, userId);
            }
            break;
            
        default: // Ramp down - Light operations only
            userProfileLanding(baseUrl, cookies);
    }
}

export { handleSummary };