# Architecture

## System Overview

The xConnect Load Testing Framework is a Grafana K6-based performance testing suite for the InnodataX (Synergy) Freelancer platform. It follows a modular, layered architecture that separates concerns across configuration, scenario definitions, utility functions, test execution, reporting, and automation.

## Architecture Diagram

```
+-----------------------------------------------------------------------+
|                         EXECUTION LAYER                               |
|  +------------------+  +-------------------+  +--------------------+  |
|  |  Local (CLI)     |  |  Docker / Docker  |  |  K6 Cloud          |  |
|  |  k6 run <script> |  |  Compose          |  |  --out cloud       |  |
|  +------------------+  +-------------------+  +--------------------+  |
+-----------------------------------------------------------------------+
         |                         |                        |
         v                         v                        v
+-----------------------------------------------------------------------+
|                         ORCHESTRATION LAYER                            |
|  +---------------------------------------------------------------+   |
|  |  Scripts/                               Automation Scripts    |   |
|  |  run-progressive-tests.sh/bat          31 total              |   |
|  |  run-100vu-test.sh/bat                 .sh + .bat pairs      |   |
|  |  run-specialized-tests.sh/bat          Cross-platform         |   |
|  +---------------------------------------------------------------+   |
|  +---------------------------------------------------------------+   |
|  |  Tests/                                  Test Definitions     |   |
|  |  smoke/         1 VU, 30s sanity checks                      |   |
|  |  load/          Normal load simulation                       |   |
|  |  stress/        Breaking point analysis (up to 200+ VUs)     |   |
|  |  spike/         Sudden traffic surge tests                   |   |
|  |  endurance/     Long-term stability (1hr+)                   |   |
|  |  progressive/   250->1000 VU ramp tests                      |   |
|  |  local/         Phased local tests (100/250/500/750/1000 VU) |   |
|  |  cloud/         Cloud-executed phased tests                  |   |
|  +---------------------------------------------------------------+   |
+-----------------------------------------------------------------------+
         |                         |                        |
         v                         v                        v
+-----------------------------------------------------------------------+
|                         CONFIGURATION LAYER                            |
|  +------------------+  +-------------------+  +--------------------+  |
|  |  base-config.js  |  |  test-options.js  |  |  .env              |  |
|  |  Global params   |  |  Scenarios, exec, |  |  Environment vars  |  |
|  |  VU counts, URLs |  |  thresholds       |  |  User credentials  |  |
|  +------------------+  +-------------------+  +--------------------+  |
|  +---------------------------------------------------------------+   |
|  |  progressive-config.js - Load multipliers, phase calculations  |   |
|  +---------------------------------------------------------------+   |
+-----------------------------------------------------------------------+
         |                         |                        |
         v                         v                        v
+-----------------------------------------------------------------------+
|                         UTILITY / SCENARIO LAYER                      |
|  +------------------+  +-------------------+  +--------------------+  |
|  |  Profile Scen.   |  |  Job Scenarios    |  |  Metrics           |  |
|  |  (11 scenarios)  |  |  (5 scenarios)    |  |  Custom K6 metrics  |  |
|  +------------------+  +-------------------+  +--------------------+  |
|  +------------------+  +-------------------+  +--------------------+  |
|  |  Validation      |  |  Headers          |  |  Session           |  |
|  |  HTTP assertions |  |  Browser headers  |  |  Cookie management |  |
|  +------------------+  +-------------------+  +--------------------+  |
|  +------------------+  +-------------------+  +--------------------+  |
|  |  Data Loader     |  |  Intervals        |  |  Reporting         |  |
|  |  CSV/binary load |  |  Think-time sim.  |  |  HTML/JSON/summary |  |
|  +------------------+  +-------------------+  +--------------------+  |
|  +---------------------------------------------------------------+   |
|  |  stage-reporting.js - Progressive load stage breakdown reports  |  |
|  +---------------------------------------------------------------+   |
+-----------------------------------------------------------------------+
         |                         |                        |
         v                         v                        v
+-----------------------------------------------------------------------+
|                         DATA LAYER                                    |
|  +------------------+  +-------------------+  +--------------------+  |
|  |  tests/data/     |  |  reports/         |  |  reports/          |  |
|  |  jobs.csv        |  |  summary_*.html   |  |  progressive/      |  |
|  |  search_terms.csv|  |  results.json     |  |  Stage breakdowns  |  |
|  |  uploads/        |  |  results.csv      |  |  Comparison data   |  |
|  +------------------+  +-------------------+  +--------------------+  |
+-----------------------------------------------------------------------+
         |                         |                        |
         v                         v                        v
+-----------------------------------------------------------------------+
|                         OBSERVABILITY LAYER                            |
|  +------------------+  +-------------------+  +--------------------+  |
|  |  InfluxDB        |  |  Grafana          |  |  K6 Cloud          |  |
|  |  Metrics storage |  |  Dashboards       |  |  Cloud reporting   |  |
|  |  Port 8086       |  |  Port 3000        |  |  Results storage   |  |
|  +------------------+  +-------------------+  +--------------------+  |
+-----------------------------------------------------------------------+
```

## Layered Architecture

### 1. Configuration Layer

The foundation of the framework. All environment-specific parameters are externalized from test logic.

- **Environment Variables** (`.env`): User credentials, session identifiers, base URLs
- **Base Config** (`config/base-config.js`): Global parameters, default VU counts, URL definitions
- **Test Options** (`config/test-options.js`): K6 execution scenarios, executor types (ramping-VUs, constant-VUs), performance thresholds
- **Progressive Config** (`config/progressive-config.js`): VU multipliers for progressive phases, phase calculation utilities

Configuration precedence: CLI flags > environment variables > config files > defaults

### 2. Scenario Layer

Encapsulates business operations as reusable, composable functions.

- **Profile Scenarios** (`utils/scenarios/profile-scenarios.js`): 11 functions covering the full freelancer profile lifecycle (landing, CRUD operations, file uploads, ICAP submission)
- **Job Scenarios** (`utils/scenarios/job-scenarios.js`): 5 functions covering job discovery and application workflows (dashboard, search, info retrieval, apply, save)

Each scenario function is self-contained with its own HTTP calls, assertions, and error handling, making them independently executable and composable into larger test flows.

### 3. Utility Layer

Shared services consumed by scenarios and tests.

| Module | Responsibility |
|--------|---------------|
| `validation.js` | HTTP response assertions, status code checks, content verification |
| `headers.js` | Browser-emulating HTTP headers (Chrome on Windows) |
| `session.js` | Cookie and session state management |
| `metrics.js` | Custom K6 metrics (Counter, Rate, Trend) for assertions, success rates, response times |
| `data-loader.js` | CSV file loading with graceful fallbacks, binary file loading for uploads |
| `intervals.js` | Realistic user think-time simulation between operations |
| `reporting.js` | HTML report generation (via benc-uk/k6-reporter), console summary |
| `stage-reporting.js` | Enhanced reporting for progressive load tests with per-stage breakdown |

### 4. Test Layer

Defines execution configurations that compose scenarios into load profiles.

- **Smoke**: 1 VU, 30s — minimal validation
- **Load**: 1-10 VUs per scenario, 1-5min — normal conditions
- **Stress**: 10->50->100->200 VUs, ~30min — breaking point
- **Spike**: 5->100 VU instant, ~5min — surge handling
- **Endurance**: 20 VUs, 60min+ — stability
- **Progressive**: 250->500->750->1000 VUs, ~37min — capacity planning
- **Local/Cloud Phased**: Fixed VU per phase (100-1000), 9-16min each

### 5. Automation Layer

Cross-platform shell scripts orchestrating multi-phase test execution.

- `.sh` scripts for Linux/macOS environments
- `.bat` scripts for Windows environments
- Each major test category has paired automation scripts
- Scripts handle sequencing, timing, report directory creation, and post-processing

### 6. Observability Layer

Multiple output channels for metrics collection and visualization.

- **HTML Reports**: Self-contained HTML files with summary statistics and visualizations
- **JSON/CSV**: Machine-parseable raw metrics for custom analysis
- **InfluxDB**: Time-series metrics storage for historical analysis
- **Grafana**: Pre-provisioned dashboards for real-time visualization
- **K6 Cloud**: Remote execution and centralized result aggregation

## Data Flow

### Single Test Execution

```
User Input (CLI/env) 
    --> Configuration Resolution (config/*.js + .env)
    --> K6 Runtime Initialization
        --> Data Loading (CSV files, binary uploads)
        --> Scenario Execution Loop
            --> HTTP Request (via utils/headers.js)
            --> Response Validation (via utils/validation.js)
            --> Metric Recording (via utils/metrics.js)
            --> Think-time Interval (via utils/intervals.js)
        --> Test Completion
    --> Report Generation (via utils/reporting.js)
        --> HTML Report
        --> JSON Summary
        --> Console Output
    --> External Output (optional)
        --> InfluxDB
        --> K6 Cloud
        --> CSV/JSON files
```

### Progressive Load Test Flow

```
run-progressive-tests.sh
    --> Phase 1: 250 VU (hold 5min)
        --> Collect stage metrics
        --> Generate stage report
    --> Phase 2: 500 VU (hold 5min)
        --> Collect stage metrics
        --> Generate stage report
    --> Phase 3: 750 VU (hold 5min)
        --> Collect stage metrics
        --> Generate stage report
    --> Phase 4: 1000 VU (hold 10min)
        --> Collect stage metrics
        --> Generate stage report
    --> Aggregate Results
        --> Stage comparison analysis
        --> Performance trend report
        --> Capacity recommendation
```

## Key Design Decisions

### 1. Module Resolution Strategy

The framework resolves module imports at the K6 level using environment variables and exported test options:

```javascript
// Entry point pattern (tests/load/globalSourcing.js)
const scenarioFunctions = __ENV.K6_SCENARIO
    ? { [__ENV.K6_SCENARIO]: scenarioMap[__ENV.K6_SCENARIO] }
    : scenarioMap;
```

This allows:
- Running all scenarios (default)
- Running a single scenario by name
- Composing scenarios dynamically at runtime

### 2. Graceful Degradation

The data loader implements layered fallbacks:

```javascript
// Pattern: primary source -> fallback data -> runtime error
try {
    return new SharedArray('jobs', loadCSV('tests/data/jobs.csv'));
} catch (e) {
    console.warn('...');
    return ['265', '239', '238']; // fallback IDs
}
```

All validation functions degrade to metric recording rather than hard failures, allowing tests to continue collecting data even when individual assertions fail.

### 3. Output Multiplexing

Tests support simultaneous output to multiple destinations via K6's `--out` flag and the framework's own reporting layer:

```
Test Execution
    --> K6 Runtime Metrics (http_req_duration, http_req_failed, etc.)
    --> Custom Application Metrics (failed_assertions, success_rate)
    --> Reporting Layer (handleSummary)
        --> File: summary_*.html
        --> Console: text summary
    --> External (optional)
        --> influxdb://localhost:8086/k6
        --> cloud (K6 Cloud)
        --> json=results.json
```

### 4. Cross-Platform Automation

All shell scripts have Windows `.bat` equivalents maintaining identical behavior:

```
run-progressive-tests.sh  --> run-progressive-tests.bat
run-100vu-test.sh         --> run-100vu-test.bat
setup-grafana-stack.sh    --> setup-grafana-stack.bat
```

## Technology Stack

| Component | Technology | Purpose |
|-----------|-----------|---------|
| Load Testing Engine | Grafana K6 (Go-based JS runtime) | HTTP load generation and metric collection |
| Test Scripts | JavaScript (ES6) | Scenario definitions and test logic |
| Container Runtime | Docker / Docker Compose (v3.8) | Environment isolation and orchestration |
| Metrics Database | InfluxDB 1.8 | Time-series metric storage |
| Visualization | Grafana (latest) with pre-provisioned dashboard | Real-time and historical metrics visualization |
| Cloud Execution | K6 Cloud (optional) | Distributed load generation |
| Reports | benc-uk/k6-reporter, k6-summary | HTML and console reporting |
| CI/CD | GitHub Actions / Jenkins (documented patterns) | Automated test execution |

## Performance Characteristics

| Metric | Typical Value | Scaling Factor |
|--------|--------------|----------------|
| Base URL | `https://innodatax.innodata.com/` | N/A |
| Max Local VUs | 1000+ | Dependent on system resources |
| Typical RAM per VU | ~1-2 MB | >2 GB recommended for 1000 VUs |
| Test Duration Range | 30s (smoke) to 75min (full progressive) | N/A |
| Report Size (HTML) | 500 KB - 5 MB | Proportional to requests |
| InfluxDB Storage | ~100 MB per 1000 VU / 10 min test | Configurable retention |

## Related Documents

- [Configuration Guide](CONFIGURATION.md) - Detailed configuration reference
- [Test Strategy](TEST_STRATEGY.md) - Overall testing approach and coverage
- [Observability](OBSERVABILITY.md) - Monitoring and reporting setup
- [Integration Guide](INTEGRATION.md) - CI/CD and tool integration
