# Test Strategy

## Purpose

This document defines the comprehensive testing strategy for the InnodataX (Synergy) Freelancer platform performance validation. It outlines the objectives, scope, methodologies, and success criteria for all performance testing activities.

---

## Testing Objectives

1. **Validate Performance**: Ensure the platform meets response time and throughput requirements under expected load
2. **Determine Capacity**: Identify maximum concurrent user capacity before degradation
3. **Find Breaking Points**: Establish at what load the system fails or degrades unacceptably
4. **Verify Stability**: Confirm the platform can sustain load over extended periods
5. **Assess Resilience**: Validate behavior under traffic spikes and sudden load changes
6. **Establish Baselines**: Create performance baselines for regression detection
7. **Support Capacity Planning**: Provide data-driven recommendations for infrastructure scaling

---

## Test Coverage Matrix

### Functional Coverage (16 Scenarios)

| Domain | Scenario | Operations | HTTP Methods |
|--------|----------|------------|-------------|
| **Profile** (11) | `userProfileLanding` | Profile page, CV upload check | GET |
| | `updatePositionTitle` | Position title update | POST |
| | `uploadPhoto` | Photo upload via multipart form | POST |
| | `seePublicView` | Public profile view by freelancer ID | GET |
| | `updateProfileOverview` | Profile overview text update | POST |
| | `manageLanguage` | Load, add, verify language lifecycle | GET, POST |
| | `updateWorkPreference` | Work preference form submission | POST |
| | `addEducation` | Load, add, verify education lifecycle | GET, POST |
| | `updateBankInfo` | Bank information update | POST |
| | `addDocuments` | Load, upload, verify document lifecycle | GET, POST |
| | `saveToICAP` | Save profile to ICAP system | POST |
| **Job** (5) | `findWorkLanding` | Dashboard with batch AJAX, notifications | GET |
| | `searchJobs` | Job search with CSV-loaded terms | GET |
| | `getJobInfo` | Job info retrieval with JSON parse | GET |
| | `applyJob` | Submit job application | POST |
| | `saveJob` | Save job to favorites | POST |

### Load Profile Coverage

| Test Type | Load Profile | Duration | Purpose |
|-----------|-------------|----------|---------|
| Smoke | 1 VU, flat | 30s | Basic validation |
| Load | 1-10 VUs per scenario | 1-5 min | Normal operations |
| Stress | 10->50->100->200 VU ramp | ~30 min | Find breaking point |
| Spike | 5->100 VU instant | ~5 min | Surge handling |
| Endurance | 20 VU constant | 60+ min | Long-term stability |
| Progressive | 250->500->750->1000 VU | ~37 min | Capacity planning |
| Phased | Fixed: 100/250/500/750/1000 | 9-16 min each | Stage analysis |

---

## Testing Methodology

### 1. Smoke Testing

**Objective:** Validate that the core application is accessible and functional before investing time in larger tests.

**Approach:**
- Execute the minimal set of HTTP requests covering both profile and job domains
- Verify all endpoints return HTTP 200
- Confirm response bodies contain expected content
- Run smoke tests as a prerequisite to any higher-tier test

**Success Criteria:**
```
http_req_duration:   p(95) < 2000ms
http_req_failed:     rate = 0%
failed_assertions:   count = 0
```

### 2. Load Testing

**Objective:** Establish baseline performance under expected normal load conditions.

**Approach:**
- Simulate 1-10 concurrent virtual users per scenario (16 scenarios total)
- Run with realistic user think-time intervals
- Use the `globalSourcing.js` entry point to execute all scenarios
- Execute as individual scenarios to isolate performance characteristics

**Success Criteria (Standard):**
```
http_req_duration:   p(95) < 5000ms
http_req_failed:     rate < 0.1 (10%)
failed_assertions:   count < 10
```

### 3. Stress Testing

**Objective:** Identify the system's breaking point and observe degradation patterns.

**Approach:**
- Begin with low load (10 VUs) and incrementally increase (50, 100, 200 VUs)
- Use ramping-VU executor for gradual load transitions
- Monitor for non-linear degradation in response times
- Identify the load level where error rates spike or throughput plateaus

**Success Criteria (Graduated):**
```
10 VUs:   p(95) < 3000ms
50 VUs:   p(95) < 4000ms
100 VUs:  p(95) < 5000ms
200 VUs:  p(95) < 8000ms
```

### 4. Spike Testing

**Objective:** Assess how the system handles sudden, unexpected traffic surges.

**Approach:**
- Maintain low baseline load (5 VUs)
- Instantly spike to high load (100 VUs) in a single step
- Observe recovery behavior after the spike subsides
- Detect connection pooling issues, rate limiting, or autoscaling delays

**Success Criteria:**
```
System recovers to baseline performance within 30s of spike end
No connection errors during spike
p(95) < 10000ms during spike
```

### 5. Endurance (Soak) Testing

**Objective:** Detect long-term issues such as memory leaks, resource exhaustion, or performance degradation over time.

**Approach:**
- Run moderate load (20 VUs) for extended duration (60+ minutes)
- Track response time trends over the test duration
- Monitor memory and CPU usage on the server side
- Compare early-test performance against late-test performance

**Success Criteria:**
```
Response time degradation < 20% from start to end
No memory leak indicators (continuously increasing response times)
No cumulative error increase
http_req_failed: rate < 0.05 (5%)
```

### 6. Progressive Load Testing

**Objective:** Understand how the system scales from moderate to high load and identify the optimal operating range.

**Approach:**

**Continuous Ramp (37 min):**
- Ramp from 0 to 250 VUs over 2 minutes
- Hold at 250 VUs for 5 minutes
- Ramp from 250 to 500 VUs over 2 minutes
- Hold at 500 VUs for 5 minutes
- Ramp from 500 to 750 VUs over 2 minutes
- Hold at 750 VUs for 5 minutes
- Ramp from 750 to 1000 VUs over 2 minutes
- Hold at 1000 VUs for 10 minutes
- Ramp down to 0 VUs over 3 minutes

**Phased Approach (75 min):**
- 100 VU phase: 9 minutes (baseline comparison)
- 250 VU phase: 16 minutes
- 500 VU phase: 16 minutes
- 750 VU phase: 16 minutes
- 1000 VU phase: 16 minutes

**Success Criteria:**
```
250 VUs:  p(95) < 3000ms
500 VUs:  p(95) < 5000ms
750 VUs:  p(95) < 7000ms
1000 VUs: p(95) < 10000ms
Throughput scales linearly with VU count up to identified threshold
```

### 7. Specialized Testing

**Objective:** Isolate performance characteristics of specific system components.

**Approach:**
- Profile-only tests (all 11 profile scenarios)
- Job-only tests (all 5 job scenarios)
- Read-only vs. write-heavy comparisons
- With and without user think-time intervals
- Heavy load on specific operations (search, CRUD, file uploads)

**Success Criteria:** Context-dependent per test objective.

---

## Test Data Strategy

### Data Categories
| Category | Source | Purpose |
|----------|--------|---------|
| Job IDs | `tests/data/jobs.csv` | Parameterize job-related scenarios |
| Search Terms | `tests/data/search_terms.csv` | Vary job search queries |
| Photo Upload | `tests/data/uploads/*.png` | Profile photo upload testing |
| Document Upload | `tests/data/uploads/*.pdf` | Document upload testing |

### Data Management Principles
1. **Realistic Data**: Use data representative of production distributions
2. **Data Rotation**: Rotate test data to prevent caching artifacts
3. **No PII**: Never use real personal data in test datasets
4. **Graceful Fallbacks**: All data loaders provide default values
5. **Idempotent Operations**: Prefer operations that don't create persistent state

### Data Isolation
- Each test run should use unique or rotated data where possible
- Document test data requirements for each scenario in `docs/SCENARIOS.md`
- Clean up created test data after test completion when feasible

---

## Environment Strategy

### Environment Types
| Environment | Purpose | Configuration |
|-------------|---------|---------------|
| Development | Scenario development and debugging | Local K6, dev endpoints |
| Staging | Baseline and regression testing | Staging environment, Docker |
| Production (clone) | Capacity planning | Production-like infrastructure |
| Production | Read-only monitoring tests (synthetic) | Production with monitoring only |

### Environment Requirements
- Network latency baseline documented for each environment
- Test runner resources must be sufficient (not the bottleneck)
- Server-side monitoring accessible during test execution
- Environment configuration version-controlled in `.env.example`

---

## Performance Thresholds

### Tier 1 (Smoke - Critical)
- `http_req_duration`: p(95) < 2000ms
- `http_req_failed`: rate < 0.01 (1%)
- `failed_assertions`: count = 0

### Tier 2 (Load - Standard)
- `http_req_duration`: p(95) < 5000ms
- `http_req_failed`: rate < 0.1 (10%)
- `failed_assertions`: count < 10

### Tier 3 (Stress - Relaxed)
- `http_req_duration`: p(95) < 8000ms
- `http_req_failed`: rate < 0.2 (20%)
- `failed_assertions`: count < 20

### Tier 4 (Progressive 1000 VU - Maximum)
- `http_req_duration`: p(95) < 10000ms
- `http_req_failed`: rate < 0.3 (30%)
- `failed_assertions`: count < 50

### Threshold Configuration
Thresholds are defined in `config/test-options.js` and can be overridden at runtime:
```bash
k6 run --threshold http_req_duration=p(95)<3000 tests/load/globalSourcing.js
```

---

## Reporting Strategy

### Report Types
| Report | Format | Content | Audience |
|--------|--------|---------|----------|
| Quick Summary | Console | Pass/fail, request count, duration | Test Engineer |
| HTML Report | HTML | Full metrics, charts, scenario breakdown | QA Team |
| JSON Export | JSON | Machine-parseable all metrics | Automation / CI |
| CSV Export | CSV | Raw time-series data | Analysis tools |
| Stage Report | HTML + JSON | Per-stage breakdown for progressive tests | Performance Engineers |
| Grafana Dashboard | Interactive | Real-time streaming metrics | Operations / Monitoring |

### Report Distribution
- HTML reports archived to `reports/` with timestamped filenames
- Critical threshold violations trigger notification to monitoring channels
- Baseline comparison reports generated for regression analysis
- Trend reports compiled quarterly for capacity planning

---

## Risk and Mitigation

| Risk | Impact | Likelihood | Mitigation |
|------|--------|-----------|------------|
| Test data insufficient | Incomplete coverage | Medium | Use data generation scripts |
| Environment differences | Invalid baselines | High | Document env config, use identical setups |
| Network variability | Noisy metrics | Medium | Run multiple iterations, use percentiles |
| Application changes | Broken scenarios | High | Version scenarios alongside app |
| Resource exhaustion | Inaccurate results | Low | Monitor runner resources |
| Authentication failures | Test failures | Medium | Session management with retry |

---

## Related Documents

- [Scenario Definitions](SCENARIOS.md) - Detailed scenario documentation
- [Configuration Guide](CONFIGURATION.md) - Environment and config parameters
- [Governance](GOVERNANCE.md) - Governance model and roles
- [SLAs and Benchmarks](SLAS_AND_BENCHMARKS.md) - Performance commitments
- [Observability](OBSERVABILITY.md) - Monitoring and alerting
