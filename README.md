# K6 Performance Testing Suite

A comprehensive K6 performance testing framework for the InnoX platform, converted from JMeter tests with enhanced modularity and Docker support.

## 🚀 Quick Start

```bash
# Clone and navigate to the project
cd k6-performance-tests

# Copy environment configuration
cp .env.example .env

# Edit environment variables (optional)
nano .env

# Run basic smoke test
k6 run tests/smoke/basic-validation.js

# Run full load test
k6 run tests/load/globalSourcing.js
```

## 📁 Project Structure

```
innoX-performance-tests/
├── 📋 tests/
│   ├── smoke/          # Basic validation tests (1 user, 30s)
│   ├── load/           # Normal load simulation (realistic scenarios)
│   ├── stress/         # Breaking point analysis (up to 200+ users)
│   ├── spike/          # Traffic surge testing (sudden load spikes)
│   └── endurance/      # Long-term stability (1+ hour tests)
├── 🔧 utils/           # Shared utilities and helpers
│   ├── scenarios/      # Modular test scenarios
│   ├── metrics.js      # Custom metrics and reporting
│   ├── validation.js   # Response validation functions
│   ├── data-loader.js  # CSV data and file handling
│   ├── headers.js      # HTTP headers configuration
│   ├── session.js      # Session and cookie management
│   └── reporting.js    # Report generation utilities
├── ⚙️  config/         # Environment configurations
│   ├── base-config.js  # Global parameters and VU settings
│   └── test-options.js # Test execution scenarios
├── 📊 reports/         # Generated test reports (auto-created)
├── 🐳 docker/          # Container configurations
│   ├── Dockerfile      # K6 container setup
│   └── docker-compose.yml # Multi-service orchestration
├── 📚 docs/            # Comprehensive documentation
│   ├── README.md       # Detailed usage guide
│   └── SCENARIOS.md    # Test scenario documentation
├── .env.example        # Environment variables template
└── README.md           # This file
```

## 🧪 Test Types

### 1. **Smoke Tests** (`tests/smoke/`)
**Purpose**: Basic validation that the system works
- **Load**: 1 user for 30 seconds
- **Use Case**: Quick sanity check before larger tests
- **Command**: `k6 run tests/smoke/basic-validation.js`

### 2. **Load Tests** (`tests/load/`)
**Purpose**: Normal expected load simulation
- **Load**: Various scenarios with realistic user counts
- **Use Case**: Performance validation under normal conditions
- **Command**: `k6 run tests/load/globalSourcing.js`

### 3. **Stress Tests** (`tests/stress/`)
**Purpose**: Find the breaking point of the system
- **Load**: Gradually increase to 200+ users
- **Use Case**: Determine maximum system capacity
- **Command**: `k6 run tests/stress/breaking-point.js`

### 4. **Spike Tests** (`tests/spike/`)
**Purpose**: Test sudden traffic surges
- **Load**: Sudden spike from 5 to 100 users
- **Use Case**: Black Friday, viral content scenarios
- **Command**: `k6 run tests/spike/traffic-surge.js`

### 5. **Endurance Tests** (`tests/endurance/`)
**Purpose**: Long-term stability testing
- **Load**: 20 users for 1+ hour
- **Use Case**: Memory leaks, resource degradation detection
- **Command**: `k6 run tests/endurance/long-term-stability.js`

## ⚙️ Configuration

### Environment Variables

Create a `.env` file from the template:

```bash
cp .env.example .env
```

Key variables:
- `USER_ID`: User ID for testing (default: 1778)
- `FREELANCER_ID`: Freelancer ID for testing (default: 6514)
- `SESSION_ID`: Session ID for testing
- `K6_SCENARIO`: Specific scenario to run

### Load Configuration

Adjust virtual user counts in `config/base-config.js`:

```javascript
// Ramping scenarios (gradual load increase)
export const userProfileVUs = 1;
export const searchJobsVUs = 1;
export const jobInfoVUs = 1;

// Constant load scenarios
export const applyJobVUs = 1;
export const saveJobVUs = 1;
// ... more configurations
```

## 🎯 Running Tests

### Local Execution

#### Basic Commands
```bash
# Run smoke tests (recommended first step)
k6 run tests/smoke/basic-validation.js

# Run load tests with default settings
k6 run tests/load/globalSourcing.js

# Run stress tests to find limits
k6 run tests/stress/breaking-point.js

# Run spike tests for traffic surges
k6 run tests/spike/traffic-surge.js

# Run endurance tests for stability
k6 run tests/endurance/long-term-stability.js
```

#### Advanced Options
```bash
# Run with custom environment variables
k6 run -e USER_ID=1234 -e FREELANCER_ID=5678 tests/load/globalSourcing.js

# Run specific scenario only
k6 run -e K6_SCENARIO=userProfile tests/load/globalSourcing.js

# Run with custom VUs and duration
k6 run --vus 10 --duration 5m tests/load/globalSourcing.js

# Generate detailed output
k6 run --out json=results.json tests/load/globalSourcing.js
```

#### Available Scenarios
```bash
# Profile scenarios
k6 run -e K6_SCENARIO=userProfile tests/load/globalSourcing.js
k6 run -e K6_SCENARIO=updateProfile tests/load/globalSourcing.js
k6 run -e K6_SCENARIO=uploadPhoto tests/load/globalSourcing.js
k6 run -e K6_SCENARIO=publicView tests/load/globalSourcing.js
k6 run -e K6_SCENARIO=profileOverview tests/load/globalSourcing.js
k6 run -e K6_SCENARIO=language tests/load/globalSourcing.js
k6 run -e K6_SCENARIO=workPreference tests/load/globalSourcing.js
k6 run -e K6_SCENARIO=education tests/load/globalSourcing.js
k6 run -e K6_SCENARIO=bankInfo tests/load/globalSourcing.js
k6 run -e K6_SCENARIO=documents tests/load/globalSourcing.js
k6 run -e K6_SCENARIO=saveICAP tests/load/globalSourcing.js

# Job scenarios
k6 run -e K6_SCENARIO=findWork tests/load/globalSourcing.js
k6 run -e K6_SCENARIO=searchJobs tests/load/globalSourcing.js
k6 run -e K6_SCENARIO=jobInfo tests/load/globalSourcing.js
k6 run -e K6_SCENARIO=applyJob tests/load/globalSourcing.js
k6 run -e K6_SCENARIO=saveJob tests/load/globalSourcing.js
```

### Docker Execution

#### Setup
```bash
# Navigate to docker directory
cd docker

# Copy environment file
cp ../.env.example .env

# Edit environment variables
nano .env
```

#### Run Tests
```bash
# Run smoke tests
docker-compose up k6-smoke

# Run load tests
docker-compose up k6

# Run stress tests
docker-compose up k6-stress

# Run in background
docker-compose up -d k6

# View logs
docker-compose logs -f k6

# Clean up
docker-compose down
```

#### Custom Docker Commands
```bash
# Run with custom test file
docker-compose run k6 run tests/spike/traffic-surge.js

# Run with environment variables
docker-compose run -e USER_ID=1234 k6 run tests/load/globalSourcing.js

# Run with volume mounting for custom files
docker run --rm -v $(pwd):/app grafana/k6:latest run /app/tests/smoke/basic-validation.js
```

## 📊 Reports and Output

### Automatic Reports
- HTML reports are generated in `reports/` directory
- Filename format: `summary_YYYYMMDD_HHMMSS.html`
- Console output shows real-time metrics

### Custom Output Formats
```bash
# JSON output
k6 run --out json=results.json tests/load/globalSourcing.js

# CSV output
k6 run --out csv=results.csv tests/load/globalSourcing.js

# InfluxDB output (requires InfluxDB setup)
k6 run --out influxdb=http://localhost:8086/k6 tests/load/globalSourcing.js

# Multiple outputs
k6 run --out json=results.json --out csv=results.csv tests/load/globalSourcing.js
```

### Report Analysis
```bash
# View HTML report
open reports/summary_20250109_143022.html

# Analyze JSON results with jq
cat results.json | jq '.metrics.http_req_duration'

# Extract specific metrics
cat results.json | jq '.metrics.http_req_failed.values.rate'
```

## 🔧 Troubleshooting

### Common Issues

#### File Loading Errors
```bash
# Issue: CSV files not found
# Solution: Update paths in utils/data-loader.js or provide fallback data

# Issue: Upload files not found
# Solution: Place files in correct directory or update paths
```

#### Session Issues
```bash
# Issue: Authentication failures
# Solution: Update SESSION_ID in .env file

# Issue: Cookie warnings
# Solution: Check session.js for proper encoding
```

#### Performance Issues
```bash
# Issue: High response times
# Solution: Reduce VUs or check system resources

# Issue: High error rates
# Solution: Check thresholds in config/test-options.js
```

### Debug Mode
```bash
# Run with verbose output
k6 run --verbose tests/load/globalSourcing.js

# Run with HTTP debug
k6 run --http-debug tests/load/globalSourcing.js

# Run single iteration for debugging
k6 run --iterations 1 tests/load/globalSourcing.js
```

## 📈 Performance Thresholds

Default thresholds (configurable in `config/test-options.js`):

```javascript
thresholds: {
    http_req_duration: ['p(95)<5000'],  // 95% under 5s
    http_req_failed: ['rate<0.1'],      // <10% failure rate
    'failed_assertions': ['count<10'],   // <10 failed assertions
}
```

### Custom Thresholds
```bash
# Override thresholds via command line
k6 run --threshold http_req_duration=p(95)<2000 tests/load/globalSourcing.js
```

## 🚀 Best Practices

### Test Execution Order
1. **Start with smoke tests** - Verify basic functionality
2. **Run load tests** - Establish baseline performance
3. **Execute stress tests** - Find breaking points
4. **Perform spike tests** - Test surge handling
5. **Run endurance tests** - Check long-term stability

### Monitoring
- Monitor system resources during tests
- Check application logs for errors
- Review database performance metrics
- Monitor network utilization

### Data Management
- Use realistic test data
- Rotate test data to avoid caching effects
- Clean up test data after runs
- Backup important test results

## 📚 Additional Resources

- [K6 Documentation](https://k6.io/docs/)
- [K6 Examples](https://github.com/grafana/k6/tree/master/examples)
- [Performance Testing Best Practices](https://k6.io/docs/testing-guides/)
- [Project Documentation](docs/README.md)
- [Scenario Details](docs/SCENARIOS.md)

## 🤝 Contributing

1. Follow the modular structure
2. Add new scenarios to appropriate files
3. Update documentation for new features
4. Test changes with smoke tests first
5. Maintain backward compatibility

## 📄 License

This project is part of the InnoX platform testing suite.

---

**Framework Version**: 1.0  
**Documentation**: [Complete Docs](docs/README.md)  
**Maintained By**: Innodata QA Team