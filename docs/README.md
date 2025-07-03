# K6 Performance Testing Suite

## Overview
This is a comprehensive K6 performance testing suite for the Synergy Freelancer platform, restructured from the original JMeter tests.

## Directory Structure

```
k6-performance-tests/
├── 📋 tests/
│   ├── smoke/          # Basic validation tests
│   ├── load/           # Normal load simulation
│   ├── stress/         # Breaking point analysis
│   ├── spike/          # Traffic surge testing
│   └── endurance/      # Long-term stability
├── 🔧 utils/           # Shared utilities and helpers
├── ⚙️  config/         # Environment configurations
├── 📊 reports/         # Generated test reports
├── 🐳 docker/          # Container configurations
└── 📚 docs/            # Comprehensive documentation
```

## Test Types

### Smoke Tests (`tests/smoke/`)
- **Purpose**: Basic validation that the system works
- **Load**: 1 user for 30 seconds
- **Usage**: `k6 run tests/smoke/basic-validation.js`

### Load Tests (`tests/load/`)
- **Purpose**: Normal expected load simulation
- **Load**: Various scenarios with realistic user counts
- **Usage**: `k6 run tests/load/globalSourcing.js`

### Stress Tests (`tests/stress/`)
- **Purpose**: Find the breaking point of the system
- **Load**: Gradually increase to 200+ users
- **Usage**: `k6 run tests/stress/breaking-point.js`

### Spike Tests (`tests/spike/`)
- **Purpose**: Test sudden traffic surges
- **Load**: Sudden spike from 5 to 100 users
- **Usage**: `k6 run tests/spike/traffic-surge.js`

### Endurance Tests (`tests/endurance/`)
- **Purpose**: Long-term stability testing
- **Load**: 20 users for 1 hour
- **Usage**: `k6 run tests/endurance/long-term-stability.js`

## Configuration

### Environment Variables
- `USER_ID`: User ID for testing (default: 1778)
- `FREELANCER_ID`: Freelancer ID for testing (default: 6514)
- `SESSION_ID`: Session ID for testing (default: 5v548mmtqmuvs0pli4qp4fir0b)
- `K6_SCENARIO`: Specific scenario to run

### Test Data
- Place CSV files in the appropriate directories
- Update file paths in `utils/data-loader.js` as needed

## Running Tests

### Basic Usage
```bash
# Run smoke tests
k6 run tests/smoke/basic-validation.js

# Run load tests
k6 run tests/load/globalSourcing.js

# Run with custom environment variables
k6 run -e USER_ID=1234 -e FREELANCER_ID=5678 tests/load/globalSourcing.js

# Run specific scenario
k6 run -e K6_SCENARIO=userProfile tests/load/globalSourcing.js
```

### Available Scenarios
- `userProfile` - User profile landing page
- `updateProfile` - Update position title
- `uploadPhoto` - Photo upload functionality
- `publicView` - Public profile view
- `profileOverview` - Profile overview update
- `language` - Language management
- `workPreference` - Work preference updates
- `education` - Education management
- `bankInfo` - Bank information updates
- `documents` - Document management
- `saveICAP` - Save to ICAP
- `findWork` - Find work dashboard
- `searchJobs` - Job search functionality
- `jobInfo` - Job information retrieval
- `applyJob` - Job application
- `saveJob` - Save job functionality

## Reports
Test reports are automatically generated in the `reports/` directory with timestamps.

## Utilities

### Metrics (`utils/metrics.js`)
- Custom metrics for tracking performance
- Timestamp generation for reports

### Validation (`utils/validation.js`)
- Common validation functions
- Status code checks
- Content validation

### Data Loading (`utils/data-loader.js`)
- CSV file loading with fallback data
- File preloading for uploads

### Session Management (`utils/session.js`)
- Cookie management
- Session handling utilities

### Scenarios (`utils/scenarios/`)
- Modular scenario functions
- Profile-related scenarios
- Job-related scenarios

## Best Practices
1. Always run smoke tests before load tests
2. Monitor system resources during stress tests
3. Use appropriate test data for your environment
4. Review reports after each test run
5. Gradually increase load to find optimal performance points

---

**Framework Version**: 1.0  
**Documentation**: [Complete Docs](docs/README.md)  
**Maintained By**: Innodata QA Team