# K6 Performance Tests - Configuration Guide

This guide covers all configuration options for the K6 performance testing suite, including environment variables, test parameters, and advanced settings.

## 📋 Configuration Overview

The test suite uses a layered configuration approach:
1. **Environment Variables** - Runtime configuration
2. **Config Files** - Base settings and test options
3. **Command Line** - Override parameters
4. **Test Files** - Scenario-specific settings

## 🌍 Environment Variables

### Core Configuration

#### User Authentication
```bash
# Primary user credentials
USER_ID=1778                    # User ID for testing
FREELANCER_ID=6514             # Freelancer ID for testing
SESSION_ID=5v548mmtqmuvs0pli4qp4fir0b  # Valid session ID

# Example usage
export USER_ID=1234
export FREELANCER_ID=5678
export SESSION_ID=your_session_id
```

#### Test Selection
```bash
# Scenario selection
K6_SCENARIO=userProfile        # Specific scenario to run

# Available scenarios:
# Profile: userProfile, updateProfile, uploadPhoto, publicView, profileOverview
# Profile Details: language, workPreference, education, bankInfo, documents, saveICAP
# Jobs: findWork, searchJobs, jobInfo, applyJob, saveJob
```

### Load Configuration

#### Virtual User Settings
```bash
# Light load testing
LIGHT_LOAD=5                   # Minimal user load
MEDIUM_LOAD=25                 # Moderate user load
HEAVY_LOAD=100                 # High user load
PEAK_LOAD=250                  # Peak traffic simulation
STRESS_LOAD=500                # Stress testing load
```

#### Duration Settings
```bash
# Test timing
RAMP_UP_DURATION=2m            # Time to reach target load
STEADY_DURATION=10m            # Time to maintain load
RAMP_DOWN_DURATION=1m          # Time to reduce load
SOAK_DURATION=30m              # Extended duration for endurance tests
```

### Performance Thresholds

#### Response Time Limits
```bash
# Response time thresholds (milliseconds)
RESPONSE_TIME_95=2000          # 95th percentile limit
RESPONSE_TIME_99=5000          # 99th percentile limit
RESPONSE_TIME_AVG=1000         # Average response time limit
RESPONSE_TIME_MAX=10000        # Maximum acceptable response time
```

#### Error Rate Limits
```bash
# Error thresholds (decimal format)
ERROR_RATE=0.05                # Maximum 5% error rate
TIMEOUT_RATE=0.02              # Maximum 2% timeout rate
ASSERTION_FAILURES=10          # Maximum failed assertions
```

#### Throughput Requirements
```bash
# Performance requirements
MIN_THROUGHPUT=100             # Minimum requests per second
MAX_RESPONSE_SIZE=5000000      # Maximum response size (bytes)
CONNECTION_TIMEOUT=30000       # Connection timeout (milliseconds)
```

### Environment File Setup

#### Create .env File
```bash
# Copy template
cp .env.example .env

# Edit configuration
nano .env
```

#### Example .env File
```bash
# User Configuration
USER_ID=1778
FREELANCER_ID=6514
SESSION_ID=5v548mmtqmuvs0pli4qp4fir0b
K6_SCENARIO=userProfile

# Load Configuration
LIGHT_LOAD=5
MEDIUM_LOAD=25
HEAVY_LOAD=100
PEAK_LOAD=250
STRESS_LOAD=500

# Duration Settings
RAMP_UP_DURATION=2m
STEADY_DURATION=10m
RAMP_DOWN_DURATION=1m
SOAK_DURATION=30m

# Performance Thresholds
RESPONSE_TIME_95=2000
RESPONSE_TIME_99=5000
ERROR_RATE=0.05
MIN_THROUGHPUT=100

# Advanced Settings
HTTP_TIMEOUT=30s
MAX_REDIRECTS=10
USER_AGENT=K6-Performance-Test/1.0
```

## ⚙️ Configuration Files

### Base Configuration (`config/base-config.js`)

#### Global Parameters
```javascript
// Server configuration
export const baseUrl = 'https://synergy-profile.innodata.com';

// User credentials (from environment or defaults)
export const userId = __ENV.USER_ID || '1778';
export const freelanceId = __ENV.FREELANCER_ID || '6514';
export const sessionId = __ENV.SESSION_ID || '5v548mmtqmuvs0pli4qp4fir0b';
```

#### Virtual User Configuration
```javascript
// Ramping scenarios (gradual load increase)
export const userProfileVUs = parseInt(__ENV.LIGHT_LOAD) || 1;
export const searchJobsVUs = parseInt(__ENV.LIGHT_LOAD) || 1;
export const jobInfoVUs = parseInt(__ENV.LIGHT_LOAD) || 1;

// Constant load scenarios
export const applyJobVUs = parseInt(__ENV.LIGHT_LOAD) || 1;
export const saveJobVUs = parseInt(__ENV.LIGHT_LOAD) || 1;
export const uploadPhotoVUs = parseInt(__ENV.LIGHT_LOAD) || 1;
export const updateProfileVUs = parseInt(__ENV.LIGHT_LOAD) || 1;
export const publicViewVUs = parseInt(__ENV.LIGHT_LOAD) || 1;
export const profileOverviewVUs = parseInt(__ENV.LIGHT_LOAD) || 1;
export const languageVUs = parseInt(__ENV.LIGHT_LOAD) || 1;
export const workPreferenceVUs = parseInt(__ENV.LIGHT_LOAD) || 1;
export const educationVUs = parseInt(__ENV.LIGHT_LOAD) || 1;
export const bankInfoVUs = parseInt(__ENV.LIGHT_LOAD) || 1;
export const documentsVUs = parseInt(__ENV.LIGHT_LOAD) || 1;
export const saveICAPVUs = parseInt(__ENV.LIGHT_LOAD) || 1;
export const findWorkVUs = parseInt(__ENV.LIGHT_LOAD) || 1;
```

### Test Options (`config/test-options.js`)

#### Global Thresholds
```javascript
export const options = {
    thresholds: {
        // Response time thresholds
        http_req_duration: [
            `p(95)<${__ENV.RESPONSE_TIME_95 || 5000}`,
            `p(99)<${__ENV.RESPONSE_TIME_99 || 10000}`,
            `avg<${__ENV.RESPONSE_TIME_AVG || 2000}`
        ],
        
        // Error rate thresholds
        http_req_failed: [`rate<${__ENV.ERROR_RATE || 0.1}`],
        
        // Custom metrics
        'failed_assertions': [`count<${__ENV.ASSERTION_FAILURES || 10}`],
        
        // Throughput requirements
        http_reqs: [`rate>${__ENV.MIN_THROUGHPUT || 1}`]
    },
    
    // Global settings
    setupTimeout: '60s',
    teardownTimeout: '60s',
    
    // HTTP settings
    http: {
        timeout: __ENV.HTTP_TIMEOUT || '30s',
        maxRedirects: parseInt(__ENV.MAX_REDIRECTS) || 10,
    }
};
```

#### Scenario Configuration
```javascript
scenarios: {
    userProfile: {
        executor: 'ramping-vus',
        startVUs: 0,
        stages: [
            { duration: __ENV.RAMP_UP_DURATION || '10s', target: userProfileVUs },
            { duration: __ENV.STEADY_DURATION || '30s', target: userProfileVUs },
            { duration: __ENV.RAMP_DOWN_DURATION || '5s', target: 0 },
        ],
        gracefulRampDown: '5s',
        exec: 'userProfileLanding',
    },
    // ... more scenarios
}
```

## 🎛️ Advanced Configuration

### HTTP Configuration

#### Headers Configuration (`utils/headers.js`)
```javascript
// Common headers
export const commonHeaders = {
    'User-Agent': __ENV.USER_AGENT || 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    'Accept-Encoding': 'gzip, deflate, br, zstd',
    'Accept-Language': __ENV.ACCEPT_LANGUAGE || 'en-US,en;q=0.9',
    'Cache-Control': 'no-cache',
    'Pragma': 'no-cache'
};

// Form POST headers
export const formHeaders = Object.assign({}, commonHeaders, {
    'Content-Type': 'application/x-www-form-urlencoded'
});

// JSON headers
export const jsonHeaders = Object.assign({}, commonHeaders, {
    'Content-Type': 'application/json'
});

// File upload headers
export const uploadHeaders = Object.assign({}, commonHeaders, {
    // Content-Type will be set automatically for multipart/form-data
});
```

#### Session Configuration (`utils/session.js`)
```javascript
export function getCookies(sessionId) {
    return {
        'PHPSESSID': sessionId,
        'g_state': encodeURIComponent(JSON.stringify({i_l:0})),
        // Add more cookies as needed
        'timezone': __ENV.TIMEZONE || 'UTC',
        'language': __ENV.LANGUAGE || 'en'
    };
}
```

### Data Configuration

#### CSV Data Loading (`utils/data-loader.js`)
```javascript
// Configurable file paths
const CSV_BASE_PATH = __ENV.CSV_BASE_PATH || 'C:/Users/J3D/jmeter/synergy_freelancer/csv/';
const UPLOAD_BASE_PATH = __ENV.UPLOAD_BASE_PATH || 'C:/Users/J3D/jmeter/synergy_freelancer/uploads/';

// Search terms with fallback
export const searchTerms = new SharedArray('searchTerms', function() {
    try {
        const filePath = __ENV.SEARCH_TERMS_FILE || `${CSV_BASE_PATH}search_terms.csv`;
        return open(filePath)
            .split('\n')
            .map(line => line.trim())
            .filter(line => line.length > 0);
    } catch (error) {
        console.error('Failed to load search_terms.csv:', error);
        // Fallback data from environment or defaults
        const fallbackTerms = __ENV.FALLBACK_SEARCH_TERMS || 'Java,Python,Data Entry';
        return fallbackTerms.split(',');
    }
});
```

### Metrics Configuration

#### Custom Metrics (`utils/metrics.js`)
```javascript
import { Counter, Rate, Trend, Gauge } from 'k6/metrics';

// Configurable metrics
export const failedAssertions = new Counter('failed_assertions');
export const successRate = new Rate('success_rate');
export const responseTime = new Trend('response_time');
export const activeUsers = new Gauge('active_users');

// Business metrics
export const profileUpdates = new Counter('profile_updates');
export const jobApplications = new Counter('job_applications');
export const searchQueries = new Counter('search_queries');

// Error tracking
export const authenticationErrors = new Counter('auth_errors');
export const validationErrors = new Counter('validation_errors');
export const serverErrors = new Counter('server_errors');
```

## 🔧 Command Line Configuration

### Override Environment Variables
```bash
# Single variable override
k6 run -e USER_ID=9999 tests/load/globalSourcing.js

# Multiple variables
k6 run -e USER_ID=9999 -e FREELANCER_ID=1234 -e K6_SCENARIO=userProfile tests/load/globalSourcing.js

# Load configuration from file
k6 run --env-file .env.production tests/load/globalSourcing.js
```

### Override Test Options
```bash
# Virtual users and duration
k6 run --vus 50 --duration 10m tests/load/globalSourcing.js

# Stages (ramping pattern)
k6 run --stage 2m:10,5m:25,2m:0 tests/load/globalSourcing.js

# Iterations instead of duration
k6 run --iterations 1000 --vus 10 tests/load/globalSourcing.js

# Custom thresholds
k6 run --threshold http_req_duration=p(95)<2000 --threshold http_req_failed=rate<0.05 tests/load/globalSourcing.js
```

### Output Configuration
```bash
# JSON output with custom filename
k6 run --out json=results_$(date +%Y%m%d_%H%M%S).json tests/load/globalSourcing.js

# Multiple output formats
k6 run --out json=results.json --out csv=results.csv tests/load/globalSourcing.js

# External monitoring
k6 run --out influxdb=http://localhost:8086/k6 tests/load/globalSourcing.js
```

## 🐳 Docker Configuration

### Docker Compose Environment
```yaml
# docker-compose.yml
version: '3.8'

services:
  k6:
    build: .
    environment:
      # Load from .env file
      - USER_ID=${USER_ID:-1778}
      - FREELANCER_ID=${FREELANCER_ID:-6514}
      - SESSION_ID=${SESSION_ID:-5v548mmtqmuvs0pli4qp4fir0b}
      - K6_SCENARIO=${K6_SCENARIO:-userProfile}
      
      # Load configuration
      - LIGHT_LOAD=${LIGHT_LOAD:-5}
      - MEDIUM_LOAD=${MEDIUM_LOAD:-25}
      - HEAVY_LOAD=${HEAVY_LOAD:-100}
      
      # Performance thresholds
      - RESPONSE_TIME_95=${RESPONSE_TIME_95:-2000}
      - ERROR_RATE=${ERROR_RATE:-0.05}
    volumes:
      - ./reports:/app/reports
      - ./tests:/app/tests
      - ./utils:/app/utils
      - ./config:/app/config
    command: run tests/load/globalSourcing.js
```

### Docker Environment Files
```bash
# Create environment-specific files
cp .env.example .env.development
cp .env.example .env.staging
cp .env.example .env.production

# Use specific environment
docker-compose --env-file .env.production up k6
```

## 📊 Monitoring Configuration

### InfluxDB Integration
```bash
# Environment variables for InfluxDB
export K6_INFLUXDB_URL=http://localhost:8086
export K6_INFLUXDB_DATABASE=k6
export K6_INFLUXDB_USERNAME=k6user
export K6_INFLUXDB_PASSWORD=k6pass

# Run with InfluxDB output
k6 run --out influxdb=${K6_INFLUXDB_URL}/${K6_INFLUXDB_DATABASE} tests/load/globalSourcing.js
```

### Prometheus Integration
```bash
# Prometheus configuration
export K6_PROMETHEUS_URL=http://localhost:9090
export K6_PROMETHEUS_NAMESPACE=k6

# Run with Prometheus output
k6 run --out experimental-prometheus-rw tests/load/globalSourcing.js
```

### Custom Reporting
```javascript
// utils/reporting.js configuration
export function handleSummary(data) {
    const timestamp = getTimestamp();
    const reportDir = __ENV.REPORT_DIR || 'reports';
    const reportFormat = __ENV.REPORT_FORMAT || 'html';
    
    const outputs = {};
    
    // HTML report
    if (reportFormat.includes('html')) {
        outputs[`${reportDir}/summary_${timestamp}.html`] = htmlReport(data);
    }
    
    // JSON report
    if (reportFormat.includes('json')) {
        outputs[`${reportDir}/summary_${timestamp}.json`] = JSON.stringify(data, null, 2);
    }
    
    // Console output
    outputs.stdout = textSummary(data, { indent: " ", enableColors: true });
    
    return outputs;
}
```

## 🔍 Validation Configuration

### Response Validation (`utils/validation.js`)
```javascript
// Configurable validation settings
const VALIDATION_CONFIG = {
    strictMode: __ENV.STRICT_VALIDATION === 'true',
    timeoutMs: parseInt(__ENV.VALIDATION_TIMEOUT) || 5000,
    retryCount: parseInt(__ENV.VALIDATION_RETRIES) || 3,
    logLevel: __ENV.LOG_LEVEL || 'warn'
};

export function checkStatus200(response) {
    const passed = check(response, {
        'Status is 200': (r) => r.status === 200,
    });
    
    if (!passed && VALIDATION_CONFIG.strictMode) {
        throw new Error(`HTTP ${response.status} error: ${response.body}`);
    }
    
    return passed;
}
```

## 🚀 Performance Tuning

### Resource Optimization
```bash
# Memory optimization
export K6_NO_CONNECTION_REUSE=false
export K6_NO_VU_CONNECTION_REUSE=false
export K6_BATCH_SIZE=20
export K6_BATCH_TIMEOUT=200ms

# CPU optimization
export K6_EXECUTION_SEGMENT=0:0.5  # Use only 50% of test
export K6_EXECUTION_SEGMENT_SEQUENCE=0,0.5,1  # Distributed execution
```

### Network Optimization
```bash
# Connection settings
export K6_HTTP_TIMEOUT=30s
export K6_HTTP_MAX_REDIRECTS=10
export K6_HTTP_KEEP_ALIVE=true
export K6_HTTP_COMPRESSION=gzip

# DNS settings
export K6_DNS_TTL=60s
export K6_DNS_SELECT=first
```

This comprehensive configuration guide should help you customize the K6 performance tests for your specific needs and environments.

---

**Framework Version**: 1.0  
**Documentation**: [Complete Docs](docs/README.md)  
**Maintained By**: Innodata QA Team