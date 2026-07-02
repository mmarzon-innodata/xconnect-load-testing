# Changelog

All notable changes to the xConnect Load Testing Framework are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [2.0.0] - 2025-07-01

### Added

#### Progressive Load Testing
- Continuous ramp test (`tests/progressive/ramp-to-1000.js`) with 0->250->500->750->1000 VU ramp profile
- Stage comparison test (`tests/progressive/stage-comparison.js`) for comparing performance across load levels
- Stage-specific custom metrics (`stage_250_requests`, `stage_500_requests`, etc.)
- Stage reporting module (`utils/stage-reporting.js`) with per-stage performance breakdowns
- Automated progressive test scripts (`.sh` and `.bat`)

#### Phased Local Tests
- 100/250/500/750/1000 VU individual phase tests under `tests/local/`
- Scenario-specific tests: profile-only, job-only, with/without intervals
- Specialized test variations: heavy load, CRUD-focused, read-only, search-focused
- Job variations: actions, search, dashboard-specific tests

#### Phased Cloud Tests
- Cloud counterparts for all phased tests under `tests/cloud/`
- Compatible with `--out cloud` for remote result aggregation

#### Automation Scripts
- 31 shell/batch scripts covering all test categories
- Cross-platform support: `.sh` (Linux/macOS) and `.bat` (Windows)
- Specialized runner scripts for profile variations, job variations, interval testing
- Grafana stack setup and teardown scripts

#### Observability Stack
- Docker Compose-based Grafana + InfluxDB stack (`grafana-stack.yml`)
- Pre-provisioned K6 dashboard with auto-configuration
- InfluxDB datasource provisioning configuration
- Grafana Cloud setup documentation

#### Documentation
- 8 comprehensive documentation files in `docs/`
- Detailed scenario descriptions for all 16 scenarios
- Configuration reference with environment variable documentation
- Execution guides for local, Docker, and cloud execution
- Troubleshooting guides covering common issues

### Changed

- **Test entry point structure**: Consolidated all scenario imports into `tests/load/globalSourcing.js` with environment-variable-based scenario selection
- **Module architecture**: Separated profile and job scenarios into distinct modules under `utils/scenarios/`
- **Data loading**: Replaced inline test data with `utils/data-loader.js` supporting CSV and binary file loading
- **Configuration**: Extracted all configurable parameters into `config/base-config.js` and `config/test-options.js`
- **Header management**: Centralized HTTP headers in `utils/headers.js` with Chrome browser emulation
- **Session management**: Isolated cookie/session logic in `utils/session.js`
- **Validation**: Created dedicated validation utility (`utils/validation.js`) with standardized assertion patterns

### Fixed

- NaN durations in HTML reports resolved
- Progressive load ramp stabilization timing adjusted
- CSV file path resolution for Docker-mounted volumes
- Cookie encoding for session-based authentication

---

## [1.0.0] - 2024-06-15

### Added

- Initial migration of JMeter tests to K6 JavaScript framework
- Smoke test suite (`tests/smoke/`) for basic validation
- Load test suite (`tests/load/`) with 16 scenarios covering profile management and job sourcing
- Stress test (`tests/stress/breaking-point.js`) with progressive VU ramp
- Spike test (`tests/spike/traffic-surge.js`) for sudden load testing
- Endurance test (`tests/endurance/long-term-stability.js`) for 1-hour stability validation
- Custom metrics module (`utils/metrics.js`) with Counter, Rate, and Trend metrics
- HTML reporting via `benc-uk/k6-reporter` with `handleSummary` integration
- Dockerfile and Docker Compose setup for containerized execution
- Environment variable configuration via `.env`
- Test data files (jobs.csv, search_terms.csv, upload samples)
- Base configuration (`config/base-config.js`) and test options (`config/test-options.js`)
- Utility modules: validation, headers, session management, data loading, intervals, reporting

### Notes

- Initial release represents direct migration from Apache JMeter (.jmx) to K6 (.js)
- All JMeter thread groups, listeners, and assertions converted to K6 equivalents
- Performance thresholds established at p95 < 5000ms, failure rate < 10%

---

## [0.1.0] - 2024-Q2

### Added

- Proof-of-concept K6 implementation with 5 core scenarios
- Basic HTTP request patterns and response validation
- Initial Docker support for CI/CD pipeline integration

---

## Version History

| Version | Date | Highlights |
|---------|------|-----------|
| 2.0.0 | 2025-07-01 | Progressive load testing, phased tests, 31 automation scripts, Grafana stack, comprehensive documentation |
| 1.0.0 | 2024-06-15 | Initial K6 release, JMeter migration, 16 scenarios, Docker support |
| 0.1.0 | 2024-Q2 | Proof-of-concept |
