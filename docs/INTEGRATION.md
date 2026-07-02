# Integration Guide

## Overview

This document describes how the xConnect Load Testing Framework integrates with CI/CD pipelines, monitoring systems, alerting, and external tools. It provides configuration examples for common integration scenarios.

---

## CI/CD Pipeline Integration

### GitHub Actions

#### Basic Integration
Run smoke tests on every push and load tests on scheduled intervals:

```yaml
# .github/workflows/performance-tests.yml
name: Performance Tests

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]
  schedule:
    - cron: '0 6 * * 1'  # Every Monday at 6 AM

jobs:
  smoke-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Install K6
        run: |
          sudo apt-get update
          sudo apt-get install -y gnupg
          sudo gpg -k
          sudo gpg --no-default-keyring --keyring /usr/share/keyrings/k6-archive-keyring.gpg --keyserver hkp://keyserver.ubuntu.com:80 --recv-keys C5AD17C747E3415A3642D57D77C6C491D6AC1D69
          echo "deb [signed-by=/usr/share/keyrings/k6-archive-keyring.gpg] https://dl.k6.io/deb stable main" | sudo tee /etc/apt/sources.list.d/k6.list
          sudo apt-get update
          sudo apt-get install k6

      - name: Run Smoke Tests
        run: k6 run tests/smoke/basic-validation.js
        env:
          USER_ID: ${{ secrets.TEST_USER_ID }}
          FREELANCER_ID: ${{ secrets.TEST_FREELANCER_ID }}
          SESSION_ID: ${{ secrets.TEST_SESSION_ID }}

  load-tests:
    if: github.event_name == 'schedule'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Install K6
        run: |
          sudo apt-get update
          sudo apt-get install -y gnupg
          sudo gpg -k
          sudo gpg --no-default-keyring --keyring /usr/share/keyrings/k6-archive-keyring.gpg --keyserver hkp://keyserver.ubuntu.com:80 --recv-keys C5AD17C747E3415A3642D57D77C6C491D6AC1D69
          echo "deb [signed-by=/usr/share/keyrings/k6-archive-keyring.gpg] https://dl.k6.io/deb stable main" | sudo tee /etc/apt/sources.list.d/k6.list
          sudo apt-get update
          sudo apt-get install k6

      - name: Run Load Tests
        run: k6 run tests/load/globalSourcing.js
        env:
          USER_ID: ${{ secrets.TEST_USER_ID }}
          FREELANCER_ID: ${{ secrets.TEST_FREELANCER_ID }}
          SESSION_ID: ${{ secrets.TEST_SESSION_ID }}

      - name: Upload Test Report
        uses: actions/upload-artifact@v4
        with:
          name: k6-report
          path: reports/

  progressive-tests:
    if: github.event_name == 'schedule' && github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Install K6
        run: |
          sudo apt-get update
          sudo apt-get install k6

      - name: Run Progressive Tests
        run: bash scripts/run-progressive-tests.sh
        env:
          USER_ID: ${{ secrets.TEST_USER_ID }}
          FREELANCER_ID: ${{ secrets.TEST_FREELANCER_ID }}
          SESSION_ID: ${{ secrets.TEST_SESSION_ID }}

      - name: Archive Progressive Reports
        uses: actions/upload-artifact@v4
        with:
          name: progressive-reports
          path: reports/progressive/
```

#### Threshold-Based Status
```yaml
# Example: Fail workflow if performance thresholds are not met
- name: Run Load Tests with Thresholds
  run: |
    k6 run --summary-export=summary.json \
           --threshold http_req_duration\[p\(95\)\]\<5000 \
           tests/load/globalSourcing.js

- name: Check Threshold Results
  run: |
    if jq -e '.metrics.http_req_duration.thresholds.fail > 0' summary.json; then
      echo "Performance thresholds not met!"
      exit 1
    fi
```

### Jenkins Pipeline

```groovy
// Jenkinsfile
pipeline {
    agent any

    environment {
        USER_ID     = credentials('test-user-id')
        FREELANCER_ID = credentials('test-freelancer-id')
        SESSION_ID  = credentials('test-session-id')
    }

    stages {
        stage('Install K6') {
            steps {
                sh 'sudo apt-get update && sudo apt-get install -y k6'
            }
        }

        stage('Smoke Tests') {
            steps {
                sh 'k6 run tests/smoke/basic-validation.js'
            }
        }

        stage('Load Tests') {
            when {
                branch 'main'
            }
            steps {
                sh 'k6 run tests/load/globalSourcing.js'
            }
            post {
                always {
                    archiveArtifacts artifacts: 'reports/*.html', allowEmptyArchive: true
                    junit 'reports/*.xml'
                }
            }
        }

        stage('Progressive Load Tests') {
            when {
                expression { env.BRANCH_NAME == 'main' && env.RUN_PROGRESSIVE == 'true' }
            }
            steps {
                sh 'bash scripts/run-progressive-tests.sh'
            }
            post {
                always {
                    archiveArtifacts artifacts: 'reports/progressive/*', allowEmptyArchive: true
                }
            }
        }
    }

    post {
        failure {
            emailext(
                subject: "Performance Test Failure: ${env.BUILD_TAG}",
                body: "Performance tests failed. Check ${env.BUILD_URL} for details.",
                to: 'qa-team@innodata.com'
            )
        }
    }
}
```

### GitLab CI

```yaml
# .gitlab-ci.yml
image: grafana/k6:latest

stages:
  - smoke
  - load
  - progressive

variables:
  USER_ID: ${TEST_USER_ID}
  FREELANCER_ID: ${TEST_FREELANCER_ID}
  SESSION_ID: ${TEST_SESSION_ID}

smoke-tests:
  stage: smoke
  script:
    - k6 run tests/smoke/basic-validation.js
  only:
    - merge_requests
    - main

load-tests:
  stage: load
  script:
    - k6 run tests/load/globalSourcing.js
  artifacts:
    paths:
      - reports/
  only:
    - main

progressive-tests:
  stage: progressive
  script:
    - k6 run tests/progressive/ramp-to-1000.js
  artifacts:
    paths:
      - reports/progressive/
  only:
    - schedules
```

---

## Monitoring Stack Integration

### InfluxDB + Grafana

#### Docker Compose Setup
```yaml
version: '3.8'

services:
  influxdb:
    image: influxdb:1.8
    ports:
      - "8086:8086"
    environment:
      - INFLUXDB_DB=k6
    volumes:
      - influxdb-data:/var/lib/influxdb

  grafana:
    image: grafana/grafana:latest
    ports:
      - "3000:3000"
    environment:
      - GF_SECURITY_ADMIN_PASSWORD=admin
      - GF_INSTALL_PLUGINS=
    volumes:
      - ./grafana/provisioning:/etc/grafana/provisioning
      - ./grafana/dashboards:/var/lib/grafana/dashboards
    depends_on:
      - influxdb

  k6:
    image: grafana/k6:latest
    volumes:
      - ../:/app
    working_dir: /app
    command: run tests/load/globalSourcing.js --out influxdb=http://influxdb:8086/k6
    depends_on:
      - influxdb

volumes:
  influxdb-data:
```

#### Running with Dual Output
```bash
# Local + InfluxDB
k6 run --out influxdb=http://localhost:8086/k6 tests/load/globalSourcing.js

# Local + K6 Cloud
k6 run --out cloud tests/load/globalSourcing.js

# Local + InfluxDB + K6 Cloud
k6 run \
  --out influxdb=http://localhost:8086/k6 \
  --out cloud \
  tests/load/globalSourcing.js

# All outputs
k6 run \
  --out json=results.json \
  --out csv=results.csv \
  --out influxdb=http://localhost:8086/k6 \
  tests/load/globalSourcing.js
```

---

## Alerting Integration

### Grafana Alerts
Configure alerts in Grafana using the pre-provisioned K6 dashboard:

| Alert Rule | Condition | Severity | Channel |
|-----------|-----------|----------|---------|
| High Response Time | `http_req_duration p95 > 5000ms` | Warning | Email, Slack |
| Critical Response Time | `http_req_duration p95 > 10000ms` | Critical | PagerDuty |
| High Error Rate | `http_req_failed rate > 0.1` | Critical | PagerDuty, Slack |
| Assertion Failures | `failed_assertions > 10` | Warning | Email |

### Webhook Integration
```json
{
  "alert": "High Response Time",
  "status": "firing",
  "values": {
    "p95": 7234,
    "threshold": 5000
  },
  "test": "Progressive Load Test",
  "stage": "750 VUs",
  "timestamp": "2025-07-01T14:30:00Z",
  "environment": "staging"
}
```

---

## Reporting Integration

### HTML Report Publishing
```bash
# Serve reports on internal web server
cp reports/*.html /var/www/html/perf-reports/

# Archive with timestamps
cp reports/summary*.html reports/archive/summary_$(date +%Y%m).html
```

### JSON Export for External Tools
```bash
# Extract metrics for external dashboard
cat results.json | jq '{
  p95: .metrics.http_req_duration.values."p(95)",
  error_rate: .metrics.http_req_failed.values.rate,
  throughput: .metrics.http_reqs.values.rate
}' > metrics_extract.json
```

### Slack Notification
```bash
#!/bin/bash
# notify-slack.sh
WEBHOOK_URL="$SLACK_WEBHOOK_URL"
MESSAGE="{
  \"text\": \"*Performance Test Complete*\nTest: ${TEST_NAME}\nEnvironment: ${ENV}\np95: ${P95}ms\nError Rate: ${ERROR_RATE}%\nResult: ${RESULT}\"
}"
curl -X POST -H 'Content-type: application/json' --data "$MESSAGE" "$WEBHOOK_URL"
```

---

## Secrets Management

### GitHub Secrets
Store in GitHub repository Settings > Secrets and Variables:
```
TEST_USER_ID
TEST_FREELANCER_ID
TEST_SESSION_ID
INFLUXDB_URL
K6_CLOUD_TOKEN
```

### Jenkins Credentials
Use Jenkins Credentials Binding:
```groovy
withCredentials([
    string(credentialsId: 'test-user-id', variable: 'USER_ID'),
    string(credentialsId: 'test-freelancer-id', variable: 'FREELANCER_ID'),
    string(credentialsId: 'test-session-id', variable: 'SESSION_ID')
]) {
    sh 'k6 run tests/smoke/basic-validation.js'
}
```

### HashiCorp Vault
```bash
# Fetch credentials from Vault
export USER_ID=$(vault kv get -field=user_id secret/performance-test)
export SESSION_ID=$(vault kv get -field=session_id secret/performance-test)
k6 run tests/load/globalSourcing.js
```

---

## Tool Integrations

### K6 Cloud
```bash
# Authenticate
k6 login cloud --token YOUR_CLOUD_TOKEN

# Run with cloud output
k6 run --out cloud tests/load/globalSourcing.js

# Run with cloud execution (distributed)
k6 cloud tests/cloud/progressive-1000vu.js
```

### Custom Metrics Export
```javascript
// Consume K6 JSON output programmatically
import fs from 'fs';

const results = JSON.parse(fs.readFileSync('results.json', 'utf8'));
const metrics = {
    duration_p95: results.metrics.http_req_duration.values['p(95)'],
    error_rate: results.metrics.http_req_failed.values.rate,
    throughput: results.metrics.http_reqs.values.rate,
    total_requests: results.metrics.http_reqs.values.count,
};

// Send to custom analytics pipeline
await fetch('https://analytics.internal.j3d.com/metrics', {
    method: 'POST',
    body: JSON.stringify(metrics),
});
```

---

## Related Documents

- [Observability](OBSERVABILITY.md) - Monitoring and alerting details
- [Configuration Guide](CONFIGURATION.md) - Environment configuration
- [SLAs and Benchmarks](SLAS_AND_BENCHMARKS.md) - Performance targets
