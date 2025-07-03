# K6 with Local Grafana + Cloud Reporting Setup

This guide shows you how to run K6 tests with local Grafana monitoring while sending reports to K6 Cloud for comprehensive analysis.

## 🎯 Overview

This setup provides:
- **Local Real-time Monitoring**: Grafana dashboard with live metrics
- **Cloud Reporting**: Detailed analysis and historical data in K6 Cloud
- **Multiple Output Formats**: JSON, HTML, and InfluxDB storage
- **Best of Both Worlds**: Local control with cloud insights

## 🏗️ Architecture

```
K6 Test Runner
├── Local InfluxDB (metrics storage)
├── Local Grafana (real-time visualization)
├── K6 Cloud (detailed reporting)
└── Local JSON/HTML (offline analysis)
```

## 🚀 Quick Setup

### Step 1: Setup Grafana Stack

#### Linux/macOS:
```bash
# Make script executable
chmod +x scripts/setup-grafana-stack.sh

# Run setup
./scripts/setup-grafana-stack.sh
```

#### Windows:
```cmd
# Run setup
scripts\setup-grafana-stack.bat
```

### Step 2: Configure K6 Cloud (Optional)

1. **Sign up for K6 Cloud**: https://app.k6.io/
2. **Get your API token**: Account Settings → API Tokens
3. **Create a project** and note the Project ID
4. **Edit environment file**:
   ```bash
   # Edit docker/.env
   K6_CLOUD_TOKEN=your_token_here
   K6_CLOUD_PROJECT_ID=your_project_id
   ```

### Step 3: Run Tests

#### Linux/macOS:
```bash
./scripts/run-grafana-cloud-test.sh
```

#### Windows:
```cmd
scripts\run-grafana-cloud-test.bat
```

## 📊 Access Points

### Local Grafana Dashboard
- **URL**: http://localhost:3000
- **Username**: admin
- **Password**: admin
- **Dashboard**: http://localhost:3000/d/k6-performance/k6-performance-dashboard

### K6 Cloud Dashboard
- **URL**: https://app.k6.io/
- **Features**: Detailed analysis, historical trends, team collaboration

### Local Reports
- **HTML**: `reports/summary_YYYYMMDD_HHMMSS.html`
- **JSON**: `reports/grafana_cloud_YYYYMMDD_HHMMSS.json`

## 🔧 Manual Setup

### 1. Start Infrastructure

```bash
# Navigate to docker directory
cd docker

# Start Grafana stack
docker-compose -f grafana-stack.yml up -d

# Check status
docker-compose -f grafana-stack.yml ps
```

### 2. Run Test with Multiple Outputs

```bash
# With cloud reporting
k6 run \
  --out influxdb=http://localhost:8086/k6 \
  --out cloud \
  --out json=results.json \
  tests/load/grafana-cloud-100vu.js

# Local only (no cloud)
k6 run \
  --out influxdb=http://localhost:8086/k6 \
  --out json=results.json \
  tests/load/normal-100vu.js
```

## 📈 Grafana Dashboard Features

### Real-time Metrics
- **Response Time**: Average, percentiles, trends
- **Virtual Users**: Active VU count over time
- **Request Rate**: Requests per second
- **Error Rate**: Failed request percentage

### Custom Panels
- **Response Time Distribution**: Histogram view
- **Throughput Analysis**: Request volume trends
- **Error Breakdown**: Error types and patterns
- **Resource Utilization**: System performance impact

### Alerts (Optional)
```yaml
# Example alert configuration
- alert: HighResponseTime
  expr: avg(http_req_duration) > 5000
  for: 2m
  annotations:
    summary: "High response time detected"
```

## ☁️ K6 Cloud Features

### Detailed Analysis
- **Performance Insights**: Automated analysis and recommendations
- **Trend Analysis**: Historical performance comparison
- **Collaboration**: Share results with team members
- **CI/CD Integration**: Automated performance gates

### Advanced Reporting
- **Custom Dashboards**: Build team-specific views
- **Scheduled Tests**: Automated performance monitoring
- **Alerting**: Performance threshold notifications
- **API Access**: Programmatic result analysis

## 🔍 Troubleshooting

### Common Issues

#### Grafana Not Accessible
```bash
# Check if containers are running
docker-compose -f docker/grafana-stack.yml ps

# Check logs
docker-compose -f docker/grafana-stack.yml logs grafana

# Restart if needed
docker-compose -f docker/grafana-stack.yml restart grafana
```

#### InfluxDB Connection Issues
```bash
# Check InfluxDB logs
docker-compose -f docker/grafana-stack.yml logs influxdb

# Test connection
curl -i http://localhost:8086/ping

# Recreate database
docker exec k6-influxdb influx -execute "CREATE DATABASE k6"
```

#### K6 Cloud Authentication
```bash
# Test cloud connection
k6 cloud --help

# Login manually
k6 login cloud

# Check token
echo $K6_CLOUD_TOKEN
```

### Performance Issues

#### High Memory Usage
```bash
# Reduce retention in InfluxDB
docker exec k6-influxdb influx -execute "ALTER RETENTION POLICY autogen ON k6 DURATION 1h"

# Limit Grafana history
# Edit grafana dashboard time range to "Last 15 minutes"
```

#### Slow Dashboard Loading
```bash
# Reduce query frequency in Grafana
# Edit dashboard refresh rate to 10s or 30s

# Optimize InfluxDB queries
# Use appropriate time intervals in dashboard queries
```

## ⚙️ Customization

### Custom Grafana Dashboard

1. **Access Grafana**: http://localhost:3000
2. **Create New Dashboard**: + → Dashboard
3. **Add Panel**: Add new panel
4. **Configure Query**:
   ```sql
   SELECT mean("value") FROM "http_req_duration" 
   WHERE $timeFilter 
   GROUP BY time($__interval) fill(null)
   ```

### Custom K6 Cloud Configuration

Edit `tests/load/grafana-cloud-100vu.js`:

```javascript
cloud: {
    name: 'Custom Test Name',
    projectID: __ENV.K6_CLOUD_PROJECT_ID,
    note: 'Test description and context',
    tags: {
        environment: 'staging',
        team: 'performance',
        version: '1.0.0'
    }
}
```

### Multiple Environment Setup

```bash
# Development environment
K6_CLOUD_PROJECT_ID=dev_project_id

# Staging environment  
K6_CLOUD_PROJECT_ID=staging_project_id

# Production environment
K6_CLOUD_PROJECT_ID=prod_project_id
```

## 📚 Best Practices

### Local Monitoring
1. **Keep Grafana Running**: Leave containers running for continuous monitoring
2. **Regular Cleanup**: Clean old InfluxDB data periodically
3. **Dashboard Optimization**: Use appropriate time ranges and refresh rates
4. **Resource Monitoring**: Monitor Docker container resource usage

### Cloud Reporting
1. **Meaningful Names**: Use descriptive test names and notes
2. **Consistent Tagging**: Use tags for organization and filtering
3. **Regular Review**: Check cloud dashboards for trends and insights
4. **Team Collaboration**: Share important results with team members

### Data Management
1. **Local Backup**: Backup important local reports
2. **Cloud Retention**: Understand K6 Cloud data retention policies
3. **Cost Management**: Monitor K6 Cloud usage and costs
4. **Security**: Keep API tokens secure and rotate regularly

## 🔄 Maintenance

### Regular Tasks

#### Weekly
```bash
# Clean old reports
find reports/ -name "*.json" -mtime +7 -delete

# Update Grafana plugins
docker exec k6-grafana grafana-cli plugins update-all
```

#### Monthly
```bash
# Update Docker images
docker-compose -f docker/grafana-stack.yml pull
docker-compose -f docker/grafana-stack.yml up -d

# Backup Grafana dashboards
docker exec k6-grafana grafana-cli admin export-dashboard
```

This setup gives you the perfect combination of local real-time monitoring with comprehensive cloud reporting and analysis capabilities!

---

**Framework Version**: 1.0  
**Documentation**: [Complete Docs](docs/README.md)  
**Maintained By**: Innodata QA Team