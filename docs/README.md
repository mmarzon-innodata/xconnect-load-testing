# Documentation Index

The xConnect Load Testing Framework documentation is organized into modular documents covering architecture, strategy, execution, governance, and operations.

---

## Getting Started

| Document | Description |
|----------|-------------|
| **Main README** (`../README.md`) | Project overview, quick start, basic usage, troubleshooting |
| [Configuration Guide](CONFIGURATION.md) | Environment variables, config files, CLI options, Docker config, monitoring setup |
| [Running Tests](RUNNING_TESTS.md) | Prerequisites, local/Docker/cloud execution, test scheduling, CI/CD examples |

## Test Types and Scenarios

| Document | Description |
|----------|-------------|
| [Scenario Definitions](SCENARIOS.md) | Detailed descriptions of all 16 test scenarios with data requirements and error handling |
| [100 VU Baseline Testing](100VU_TESTING.md) | Standard 100 VU load test configuration and execution |
| [Progressive Testing](PROGRESSIVE_TESTING.md) | 250->1000 VU progressive ramp testing guide |
| [Local Progressive Testing](LOCAL_PROGRESSIVE_TESTING.md) | 100->1000 VU phased local testing across all environments |
| [Grafana Cloud Setup](GRAFANA_CLOUD_SETUP.md) | Local Grafana + InfluxDB + K6 Cloud integration |

## Enterprise Documentation

| Document | Description |
|----------|-------------|
| [Architecture](ARCHITECTURE.md) | System architecture, component relationships, data flow, design decisions |
| [Test Strategy](TEST_STRATEGY.md) | Overall testing methodology, coverage matrix, success criteria |
| [SLAs and Benchmarks](SLAS_AND_BENCHMARKS.md) | Performance SLAs, baseline metrics, capacity planning guidelines |
| [Observability](OBSERVABILITY.md) | Monitoring, metrics reference, alerting, reporting, stage analysis |
| [Integration](INTEGRATION.md) | CI/CD pipeline integration, tool integrations, secrets management |
| [Governance](GOVERNANCE.md) | Roles, responsibilities, test lifecycle, change management, audit trail |
| [Contributing](CONTRIBUTING.md) | Development workflow, coding standards, PR process, review checklist |
| [Security](SECURITY.md) | Credential management, vulnerability reporting, secure development practices |
| [Changelog](CHANGELOG.md) | Version history, release notes, feature additions |
| [Glossary](GLOSSARY.md) | Domain terminology, abbreviations, framework-specific terms |
| [Code of Conduct](CODE_OF_CONDUCT.md) | Community standards and enforcement guidelines |

---

## Documentation Map

```
docs/
├── README.md                    # This file - documentation index
├── ARCHITECTURE.md              # System architecture and design
├── CHANGELOG.md                 # Version history and release notes
├── CODE_OF_CONDUCT.md           # Community standards
├── CONFIGURATION.md             # Configuration reference
├── CONTRIBUTING.md              # Contribution guidelines
├── GLOSSARY.md                  # Terminology reference
├── GOVERNANCE.md                # Governance model
├── GRAFANA_CLOUD_SETUP.md       # Grafana Cloud integration
├── INTEGRATION.md               # CI/CD and tool integration
├── LOCAL_PROGRESSIVE_TESTING.md # Local progressive testing
├── OBSERVABILITY.md             # Monitoring and alerting
├── PROGRESSIVE_TESTING.md       # Progressive load testing
├── RUNNING_TESTS.md             # Test execution guide
├── SCENARIOS.md                 # Scenario definitions
├── SECURITY.md                  # Security policies
├── SLAS_AND_BENCHMARKS.md       # Performance SLAs
├── TEST_STRATEGY.md             # Testing methodology
└── 100VU_TESTING.md             # 100 VU baseline testing
```

---

## Framework Overview

The xConnect Load Testing Framework is a Grafana K6-based performance testing suite for the InnodataX (Synergy) Freelancer platform. It covers:

- **16 test scenarios**: 11 profile management + 5 job sourcing workflows
- **6 test types**: smoke, load, stress, spike, endurance, progressive
- **5 load phases**: 100, 250, 500, 750, 1000 virtual users
- **31 automation scripts**: cross-platform (`.sh` + `.bat`)
- **5 output channels**: console, HTML, JSON, CSV, InfluxDB
- **Full monitoring stack**: Grafana + InfluxDB with pre-provisioned dashboards

---

## Related Resources

- [K6 Documentation](https://k6.io/docs/)
- [K6 GitHub Examples](https://github.com/grafana/k6/tree/master/examples)
- [Performance Testing Best Practices](https://k6.io/docs/testing-guides/)

---

**Framework Version**: 2.0  
**Maintained By**: Innodata QA Team