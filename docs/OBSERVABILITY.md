# Observability

## Overview

The xConnect Load Testing Framework provides comprehensive observability through multiple output channels, real-time monitoring, historical analysis, and structured reporting. This document describes the observability architecture and how to use each component.

---

## Observability Architecture

```mermaid
flowchart LR
    subgraph Test_Execution
        A[K6 Runtime]
    end
    
    subgraph Real_Time
        B[Console Output]
        C[Grafana Dashboard]
        D[K6 Cloud]
    end
    
    subgraph Storage
        E[InfluxDB]
        F[JSON/CSV Files]
        G[K6 Cloud Storage]
    end
    
    subgraph Reporting
        H[HTML Reports]
        I[Stage Reports]
        J[Summary JSON]
    end
    
    subgraph Alerting
        K[Grafana Alerts]
        L[Slack/Email]
        M[PagerDuty]
    end
    
    A --> B
    A --> C
    A --> D
    A --> E
    A --> F
    A --> H
    A --> I
    A --> J
    C --> K
    E --> C
    K --> L
    K --> M
```

---

## Real-Time Monitoring

### Console Output
K6 provides real-time console output during test execution:

```
     /\      |‾‾| /‾‾/   /‾‾/
    /\  /  \     |  (  /   -  )   -  )
   /  \/    \    |  |  (  /   -  )   (   )  /
  /    \      |  /   \    /    \   (   )  /
 / ____ \      | / \___/ \___/ ___\   (   ) /
           /           \              \

     Built-in metrics:
     ███ ready=51s ████████████████ http_req_duration...: avg=1.2s min=150ms med=800ms max=12s p(90)=2.8s p(95)=4.2s
     ███ http_req_failed............: 2.00%  ✓ 12  ✗ 588
     ███ http_reqs..................: 600   45.3/s
     ███ vus........................: 100   min=0  max=100
     ███ vus_max....................: 100   min=100 max=100
```

Key fields in real-time output:
- `http_req_duration`: Request latency distribution
- `http_req_failed`: Error rate (✓ passed / ✗ failed)
- `http_reqs`: Total requests and throughput rate
- `vus` / `vus_max`: Current and maximum virtual users
- `iteration_duration`: Time per complete scenario iteration

### Grafana Dashboard

#### Setup
```bash
# Using Docker Compose (full monitoring stack)
cd docker
docker-compose -f grafana-stack.yml up -d

# Access Grafana at http://localhost:3000
# Default credentials: admin / admin
```

#### Pre-Provisioned Dashboard
The included dashboard (`docker/grafana/dashboards/k6-dashboard.json`) provides:

- **Request Duration Panel**: p50, p90, p95, p99, max over time
- **Error Rate Panel**: Failed requests and assertion failures
- **Throughput Panel**: Requests per second
- **Active VUs Panel**: Current virtual user count
- **Scenario Breakdown**: Metrics per scenario (when tagged)
- **Stage Analysis**: Per-stage performance for progressive tests
- **Status Codes**: HTTP status code distribution

#### Customizing the Dashboard
1. Import `docker/grafana/dashboards/k6-dashboard.json` into your Grafana instance
2. Modify panels to add environment-specific metrics
3. Set up alert rules based on performance thresholds
4. Configure dashboard refresh rate (recommended: 5-10s during tests)

---

## Metrics Reference

### Built-in K6 Metrics
| Metric | Type | Description |
|--------|------|-------------|
| `http_req_duration` | Trend | Total request duration (sending + waiting + receiving) |
| `http_req_failed` | Rate | Ratio of failed HTTP requests |
| `http_reqs` | Counter | Total number of HTTP requests made |
| `http_req_sending` | Trend | Time spent sending request data |
| `http_req_waiting` | Trend | Time spent waiting for server response (TTFB) |
| `http_req_receiving` | Trend | Time spent receiving response data |
| `http_req_blocked` | Trend | Time spent blocked before request starts |
| `http_req_connecting` | Trend | Time spent establishing TCP connection |
| `http_req_tls_handshaking` | Trend | Time spent on TLS handshake |
| `vus` | Gauge | Current number of active VUs |
| `vus_max` | Gauge | Maximum possible VUs |
| `iterations` | Counter | Total number of complete scenario iterations |
| `iteration_duration` | Trend | Time per complete iteration |
| `data_sent` | Counter | Total bytes sent |
| `data_received` | Counter | Total bytes received |
| `checks` | Rate | Rate of successful checks |

### Custom Metrics (defined in utils/metrics.js)
| Metric | Type | Description |
|--------|------|-------------|
| `failedAssertions` | Counter | Count of failed response validations |
| `successRate` | Rate | Ratio of successful operations |
| `responseTime` | Trend | Custom tracked response times |

### Progressive Load Metrics
| Metric | Type | Description |
|--------|------|-------------|
| `stage_250_requests` | Counter | Requests during 250 VU stage |
| `stage_500_requests` | Counter | Requests during 500 VU stage |
| `stage_750_requests` | Counter | Requests during 750 VU stage |
| `stage_1000_requests` | Counter | Requests during 1000 VU stage |

---

## Output Channels

### Console Summary
Default output at test completion:

```javascript
export function handleSummary(data) {
    return {
        'stdout': textSummary(data, { indent: ' ', enableColors: true }),
    };
}
```

### HTML Reports
Generated by `utils/reporting.js` using the `benc-uk/k6-reporter` library:

```javascript
export function handleSummary(data) {
    return {
        [`reports/summary_${timestamp}.html`]: htmlReport(data),
        'stdout': textSummary(data, { indent: ' ', enableColors: true }),
    };
}
```

**Report contents:**
- Summary statistics (total requests, duration, VUs)
- Request duration distribution (chart)
- Error rate breakdown
- Status code distribution
- Scenario-level breakdown
- Threshold pass/fail indicators

### JSON Export
Machine-parseable format for CI/CD integration:

```bash
k6 run --summary-export=summary.json tests/load/globalSourcing.js
```

```json
{
  "metrics": {
    "http_req_duration": {
      "type": "trend",
      "contains": "time",
      "values": {
        "avg": 1234.56,
        "min": 150.0,
        "med": 800.0,
        "max": 12000.0,
        "p(90)": 2800.0,
        "p(95)": 4200.0
      }
    },
    "http_reqs": {
      "type": "counter",
      "contains": "default",
      "values": {
        "count": 600,
        "rate": 45.3
      }
    }
  },
  "root_group": {
    "name": "",
    "path": "",
    "groups": [],
    "checks": []
  }
}
```

### CSV Export
Raw time-series data for external analysis:

```bash
k6 run --out csv=results.csv tests/load/globalSourcing.js
```

**CSV columns:**
```
timestamp, metric_name, metric_value, tags
```

### InfluxDB
Time-series storage for historical analysis:

```bash
k6 run --out influxdb=http://localhost:8086/k6 tests/load/globalSourcing.js
```

Use with Grafana for interactive dashboards.

### K6 Cloud
Remote result aggregation and distributed test execution:

```bash
k6 run --out cloud tests/load/globalSourcing.js
```

---

## Progressive Load Stage Reporting

### Stage Breakdown Report
Generated by `utils/stage-reporting.js`:

```
=== Stage Performance Summary ===
Stage 250 VUs: p95=2345ms, errors=3, throughput=85.2/s
Stage 500 VUs: p95=4567ms, errors=8, throughput=162.3/s
Stage 750 VUs: p95=6789ms, errors=15, throughput=231.1/s
Stage 1000 VUs: p95=8901ms, errors=28, throughput=312.4/s

Performance Trend:
  Response Time: +279% (250 VUs → 1000 VUs)
  Throughput:    +267% (250 VUs → 1000 VUs)
  Error Rate:    +833% (250 VUs → 1000 VUs)

Recommendation: Optimal operating range is up to 500 concurrent VUs.
```

### Stage Comparison Report
Generated files:
- `reports/progressive/progressive_ramp_*.html` — Visual stage breakdown
- `reports/progressive/stage_comparison_*.json` — Raw comparison data
- `reports/progressive/stage_summary_*.json` — Per-stage performance summary
- `reports/progressive/test_summary_*.md` — Markdown documentation

---

## Alerting

### Grafana Alert Rules
Configure alerts based on the test metrics stored in InfluxDB:

| Alert Rule | Expression | For | Severity |
|-----------|-----------|-----|----------|
| High p95 Latency | `http_req_duration_p95 > 5000` | 2m | Warning |
| Critical p95 Latency | `http_req_duration_p95 > 10000` | 1m | Critical |
| High Error Rate | `http_req_failed_rate > 0.1` | 1m | Critical |
| No Data (test stopped) | `vus_max == 0` | 5m | Warning |

### Notification Channels
- **Slack**: Real-time test status updates
- **Email**: Daily/weekly performance summary
- **PagerDuty**: Critical threshold violations during production monitoring
- **Webhook**: Custom integration with incident management systems

---

## Best Practices

### During Test Execution
- Open Grafana dashboard before starting the test
- Monitor console output for real-time pass/fail status
- Watch for sudden spikes in error rate or latency
- Observe resource usage on the test runner

### Post-Test Analysis
- Review HTML report for comprehensive metrics
- Compare results against baseline thresholds
- Archive raw JSON/CSV for trend analysis
- Update performance trend documentation

### Trend Analysis
- Track p95 latency across builds to detect regression
- Monitor throughput trends to identify scaling issues
- Compare same-load-level results across environments
- Use InfluxDB retention policies to manage storage

### Long-Term Storage
```bash
# Configure InfluxDB retention policy
influx -execute "CREATE RETENTION POLICY six_months ON k6 DURATION 26w REPLICATION 1 DEFAULT"

# Query historical data
influx -database k6 -execute "SELECT * FROM http_req_duration WHERE time > now() - 30d"
```

---

## Related Documents

- [Integration Guide](INTEGRATION.md) - CI/CD and tool integration
- [Reporting](REPORTING.md) - Report generation details
- [SLAs and Benchmarks](SLAS_AND_BENCHMARKS.md) - Performance baselines
- [Architecture](ARCHITECTURE.md) - Observability layer in the architecture
