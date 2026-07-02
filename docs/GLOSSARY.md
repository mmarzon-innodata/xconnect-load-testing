# Glossary

Domain-specific terminology used throughout the xConnect Load Testing Framework.

---

## Performance Testing Terms

| Term | Definition |
|------|-----------|
| **Baseline** | A set of reference performance metrics used for comparison in subsequent tests |
| **Breaking Point** | The load level at which system performance degrades below acceptable thresholds |
| **Concurrent Users** | Number of virtual users simultaneously executing test scenarios |
| **Constant VUs** | A K6 executor that maintains a fixed number of virtual users |
| **Endurance Test** | A test type that validates long-term stability over extended duration |
| **Executor** | K6 execution pattern defining how VUs are started, ramped, and stopped |
| **Graceful Degradation** | The ability of the system to maintain functionality (at reduced capacity) under load |
| **Iteration** | A single complete execution of the default function in a K6 test |
| **Load Test** | A test type simulating expected normal usage conditions |
| **p50 / p90 / p95 / p99** | Percentile response times: 50%/90%/95%/99% of requests complete within this time |
| **Progressive Load Test** | A test type that gradually increases load through defined stages |
| **Ramping VUs** | A K6 executor that gradually increases or decreases virtual user count |
| **Smoke Test** | Minimal validation test (1 VU, short duration) to verify basic functionality |
| **Soak Test** | See Endurance Test |
| **Spike Test** | A test type that applies sudden, dramatic increases in load |
| **Stress Test** | A test type that pushes the system beyond normal capacity to find breaking points |
| **Threshold** | A pass/fail condition on a metric (e.g., p95 < 5000ms) |
| **Throughput** | The rate of successful requests per second |
| **Virtual User (VU)** | A simulated user executing test scenarios |

---

## K6-Specific Terms

| Term | Definition |
|------|-----------|
| **check()** | K6 function that performs assertions on HTTP responses or other values |
| **Counter** | K6 metric type: a cumulative count that only increases |
| **Custom Metric** | User-defined metrics beyond K6's built-in `http_req_duration`, `http_req_failed`, etc. |
| **group()** | K6 function for organizing requests into logical groups in reports |
| **handleSummary()** | K6 function for custom report generation at test completion |
| **SharedArray** | K6 data structure for sharing read-only data across all VUs |
| **sleep()** | K6 function to pause execution (simulating user think time) |
| **stages** | K6 configuration defining load level transitions over time |
| **__ENV** | K6 global object for accessing environment variables |
| **--out** | K6 CLI flag for specifying output destinations (json, csv, influxdb, cloud) |

---

## Framework Architecture Terms

| Term | Definition |
|------|-----------|
| **base-config.js** | Configuration file containing global parameters, default VU counts, and URLs |
| **data-loader.js** | Utility module for loading CSV data and binary files |
| **globalSourcing.js** | Primary test entry point that dispatches to all 16 scenarios |
| **headers.js** | Utility module providing browser-emulating HTTP headers |
| **intervals.js** | Utility module simulating realistic user think times between operations |
| **metrics.js** | Utility module defining custom K6 metrics (Counter, Rate, Trend) |
| **profile-scenarios.js** | Module containing 11 freelancer profile test scenarios |
| **job-scenarios.js** | Module containing 5 job sourcing test scenarios |
| **progressive-config.js** | Configuration file for progressive load phase definitions |
| **reporting.js** | Utility module for HTML and console report generation |
| **session.js** | Utility module for cookie and session management |
| **stage-reporting.js** | Utility module for progressive load stage breakdown reports |
| **test-options.js** | Configuration file for K6 execution scenarios and thresholds |
| **validation.js** | Utility module providing HTTP response assertion helpers |

---

## Application Domain Terms

### Freelancer Platform

| Term | Definition |
|------|-----------|
| **Freelancer** | A platform user who provides services |
| **ICAP** | Internal system for profile data export/submission |
| **Profile** | Freelancer's public and private information including skills, experience, education |
| **Public View** | The publicly visible version of a freelancer's profile |
| **Work Preference** | Freelancer's settings for preferred work types, availability, rates |

### Job Sourcing

| Term | Definition |
|------|-----------|
| **Find Work** | The job discovery dashboard showing available opportunities |
| **Job Info** | Detailed information about a specific job posting |
| **Job Search** | Searching for jobs using keywords and filters |
| **Apply Job** | Submitting an application for a job posting |
| **Save Job** | Bookmarking a job for later reference |

### Profile Operations

| Term | Definition |
|------|-----------|
| **Position Title** | The freelancer's professional title displayed on their profile |
| **Profile Overview** | Summary text description written by the freelancer |
| **Language Management** | Adding, editing, and removing language proficiencies |
| **Work Preference** | Settings for work type, availability, hourly rate, etc. |
| **Education Management** | Adding, editing, and removing educational qualifications |
| **Bank Info** | Financial account details for payment processing |
| **Document Management** | Uploading and managing supporting documents (CV, certificates, etc.) |
| **Photo Upload** | Uploading a profile photograph |
| **ICAP Save** | Exporting profile data to the ICAP system |

---

## Infrastructure and DevOps Terms

| Term | Definition |
|------|-----------|
| **Docker Compose** | Tool for defining and running multi-container Docker applications |
| **Grafana** | Metrics visualization dashboard used for real-time test monitoring |
| **Grafana Stack** | Combined Grafana + InfluxDB setup for metrics collection and visualization |
| **InfluxDB** | Time-series database used for storing test metrics |
| **K6 Cloud** | Grafana's cloud service for distributed load testing and result aggregation |

---

## Abbreviations

| Abbreviation | Full Form |
|-------------|-----------|
| **API** | Application Programming Interface |
| **CI/CD** | Continuous Integration / Continuous Deployment |
| **CRUD** | Create, Read, Update, Delete |
| **CSV** | Comma-Separated Values |
| **CV** | Curriculum Vitae (resume) |
| **HTML** | HyperText Markup Language |
| **HTTP** | HyperText Transfer Protocol |
| **JSON** | JavaScript Object Notation |
| **PII** | Personally Identifiable Information |
| **RAM** | Random Access Memory |
| **SLA** | Service Level Agreement |
| **URL** | Uniform Resource Locator |
| **VU** | Virtual User |
| **YAML** | YAML Ain't Markup Language |

---

## Related Documents

- [Architecture](ARCHITECTURE.md) - System design and component relationships
- [Scenario Definitions](SCENARIOS.md) - Detailed scenario descriptions
