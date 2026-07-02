# SLAs and Benchmarks

## Purpose

This document defines the Service Level Agreements (SLAs), performance benchmarks, and capacity planning guidelines for the InnodataX (Synergy) Freelancer platform. These baselines are derived from the performance testing framework and serve as the authoritative reference for system performance expectations.

---

## Performance SLAs

### Response Time SLAs

| Load Level | p50 | p90 | p95 (Target) | p99 (Max) |
|------------|-----|-----|--------------|-----------|
| < 50 concurrent users | < 800ms | < 2000ms | < 3000ms | < 5000ms |
| 50 - 250 concurrent users | < 1000ms | < 3000ms | < 5000ms | < 8000ms |
| 250 - 500 concurrent users | < 1500ms | < 4000ms | < 7000ms | < 10000ms |
| 500 - 750 concurrent users | < 2000ms | < 5000ms | < 8000ms | < 12000ms |
| 750 - 1000 concurrent users | < 3000ms | < 7000ms | < 10000ms | < 15000ms |

### Availability SLAs
| Metric | Target | Measurement |
|--------|--------|-------------|
| System Availability (during tests) | >= 99.9% | Successful HTTP requests / total requests |
| Error Rate (normal load) | < 1% | `http_req_failed` rate |
| Error Rate (stress load) | < 10% | `http_req_failed` rate |
| Error Rate (peak load) | < 30% | `http_req_failed` rate (informational) |
| Assertion Pass Rate | >= 95% | Successful checks / total checks |

### Throughput SLAs
| Load Level | Minimum Throughput | Target Throughput |
|------------|-------------------|-------------------|
| < 100 concurrent users | 20 req/s | 50+ req/s |
| 100 - 250 concurrent users | 50 req/s | 100+ req/s |
| 250 - 500 concurrent users | 100 req/s | 200+ req/s |
| 500 - 1000 concurrent users | 150 req/s | 300+ req/s |
| File uploads (any load) | 5 req/s | 10+ req/s |

---

## Performance Benchmarks

### Baseline Metrics (100 VU - Standard Load)
These represent the expected performance under normal load conditions:

```yaml
baseline_100vu:
  date: "2025-07-01"
  environment: "staging"
  
  http_req_duration:
    avg: 1200ms
    p50: 950ms
    p90: 2800ms
    p95: 4200ms
    p99: 7500ms
    max: 12000ms
  
  http_req_failed:
    rate: 0.02
    count: 12
  
  http_reqs:
    rate: 45.3 req/s
    total: 13590
  
  checks:
    pass_rate: 0.98
    total: 27180
    failures: 543
  
  iterations: 360
  vus_max: 100
```

### Progressive Load Benchmarks
```yaml
progressive_benchmarks:
  stage_250vu:
    http_req_duration:
      p95: < 3000ms
    http_req_failed:
      rate: < 0.03
    throughput: "> 100 req/s"
  
  stage_500vu:
    http_req_duration:
      p95: < 5000ms
    http_req_failed:
      rate: < 0.05
    throughput: "> 200 req/s"
  
  stage_750vu:
    http_req_duration:
      p95: < 7000ms
    http_req_failed:
      rate: < 0.10
    throughput: "> 250 req/s"
  
  stage_1000vu:
    http_req_duration:
      p95: < 10000ms
    http_req_failed:
      rate: < 0.20
    throughput: "> 300 req/s"
```

### Domain-Specific Benchmarks

#### Profile Operations
| Operation | p95 Target | Notes |
|-----------|-----------|-------|
| User Profile Landing (GET) | < 3000ms | Includes CV upload status check |
| Position Title Update (POST) | < 4000ms | Form submission |
| Photo Upload (POST) | < 8000ms | Multipart form, file size dependent |
| Public View (GET) | < 3000ms | By freelancer ID |
| Profile Overview Update (POST) | < 4000ms | Text content update |
| Language Management (GET/POST) | < 5000ms | Multi-step lifecycle |
| Work Preference Update (POST) | < 4000ms | Form submission |
| Education Management (GET/POST) | < 5000ms | Multi-step lifecycle |
| Bank Info Update (POST) | < 4000ms | Financial data submission |
| Document Management (GET/POST) | < 8000ms | File upload operations |
| ICAP Save (POST) | < 5000ms | Profile export operation |

#### Job Operations
| Operation | p95 Target | Notes |
|-----------|-----------|-------|
| Find Work Landing (GET) | < 5000ms | Multiple AJAX calls, notifications, messaging |
| Job Search (GET) | < 3000ms | Parameterized search queries |
| Job Info (GET) | < 3000ms | JSON parsing and validation |
| Apply for Job (POST) | < 5000ms | Application submission |
| Save Job (POST) | < 3000ms | Bookmark operation |

---

## Capacity Planning Guidelines

### Current Capacity (Estimated)
| Load Level | Status | Notes |
|------------|--------|-------|
| 0 - 100 concurrent users | Optimal | All SLAs met consistently |
| 100 - 250 concurrent users | Acceptable | Slight degradation in p95 |
| 250 - 500 concurrent users | Marginal | Relaxed SLAs required |
| 500 - 1000 concurrent users | Degraded | Requires monitoring, relaxed thresholds |
| 1000+ concurrent users | Breaking point | Expected SLA violations |

### Scaling Recommendations
| Current Load | Action | Priority |
|-------------|--------|----------|
| p95 exceeds 5s at < 250 VUs | Investigate bottlenecks | High |
| Error rate > 5% at any level | Immediate investigation | Critical |
| Throughput plateau before 500 VUs | Review application architecture | Medium |
| File upload latency > 10s | Optimize upload pipeline | Medium |
| Memory usage growth > 5%/hour | Check for memory leaks | High |

### Resource Requirements (Test Runner)
| VU Count | Recommended RAM | Recommended CPU | Network |
|----------|----------------|-----------------|---------|
| Up to 100 VUs | 1 GB | 1 core | 100 Mbps |
| 100 - 250 VUs | 2 GB | 2 cores | 100 Mbps |
| 250 - 500 VUs | 4 GB | 4 cores | 1 Gbps |
| 500 - 1000 VUs | 8 GB | 8 cores | 1 Gbps |

---

## Benchmarking Process

### Establishing a Baseline
1. Ensure test environment matches production configuration (or document differences)
2. Run smoke test to validate environment connectivity
3. Execute 3 consecutive load test runs at 100 VUs
4. Average the results, excluding any runs with external anomalies
5. Record baseline in version-controlled benchmark file
6. Distribute baseline to QA team for review

### Regression Testing
1. Compare new test results against established baseline
2. Flag any metric exceeding baseline by > 20%
3. Investigate degradation - categorize as application issue or environment issue
4. Document findings and either update baseline or raise incident

### Benchmark Versioning
- Benchmarks are versioned with the test framework (git tags)
- Each release documents which benchmarks it targets
- Baseline updates are tracked in CHANGELOG.md

---

## SLA Violation Response

| Violation | Severity | Response | Timeline |
|-----------|----------|----------|----------|
| p95 > 5s at < 100 VUs | Critical | Immediate escalation, stop test, investigate | 1 hour |
| p95 > 8s at < 250 VUs | High | Escalate, continue test, investigate | 4 hours |
| Error rate > 10% | Critical | Stop test, immediate investigation | 1 hour |
| Error rate > 5% | High | Continue test, investigate | 24 hours |
| Throughput < 50% expected | High | Investigate, may retry | 8 hours |
| Baseline regression > 20% | Medium | Document, review in next sprint | 1 week |

---

## Benchmark Maintenance

### Review Cadence
| Activity | Frequency | Owner |
|----------|-----------|-------|
| Baseline review | Per release | Test Engineer |
| Threshold adjustment | Quarterly | Governance Board |
| Full benchmark re-evaluation | Bi-annual | QA Team |
| Capacity plan update | Quarterly | Engineering |

### Benchmark History
| Version | Date | Baseline (100 VU p95) | Notes |
|---------|------|----------------------|-------|
| 2.0 | 2025-07-01 | < 5000ms | Progressive testing added |
| 1.0 | 2024-06-15 | < 5000ms | Initial K6 migration |

---

## Related Documents

- [Test Strategy](TEST_STRATEGY.md) - Testing methodology and coverage
- [Observability](OBSERVABILITY.md) - Monitoring and metrics collection
- [Architecture](ARCHITECTURE.md) - System design and components
- [Governance](GOVERNANCE.md) - Governance model for baseline changes
