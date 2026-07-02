# Contributing

## Code of Conduct

This project adheres to a [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code. Report unacceptable behavior to the project maintainers.

## Getting Started

### Prerequisites
- Grafana K6 installed (v0.49+ recommended)
- Git
- Docker (optional, for containerized testing)
- Access to InnodataX test environment credentials

### Development Setup
```bash
git clone <repository-url>
cd xconnect-load-testing
cp .env.example .env
# Edit .env with your test credentials
```

## Contribution Workflow

### 1. Issue Tracking
- All work should be linked to a documented issue or requirement
- Use the issue tracker for feature requests, bug reports, and improvements
- Label issues appropriately: `enhancement`, `bug`, `documentation`, `test`

### 2. Branch Strategy
```
main          - Production-ready, reviewed code
├── develop   - Integration branch for features
│   ├── feature/<feature-name>
│   ├── fix/<bug-description>
│   └── docs/<documentation-topic>
```

**Branch naming conventions:**
- `feature/add-new-scenario-type`
- `fix/progressive-threshold-adjustment`
- `docs/architecture-update`
- `chore/update-dependencies`

### 3. Development Process

```mermaid
flowchart LR
    A[Create Branch] --> B[Implement Changes]
    B --> C[Test Locally]
    C --> D[Run Smoke Tests]
    D --> E[Create Pull Request]
    E --> F[Code Review]
    F --> G[Address Feedback]
    G --> H[Merge to Main]
```

### 4. Commit Messages

Use conventional commits:

```
<type>(<scope>): <description>

[optional body]
```

**Types:**
- `feat`: New feature or scenario
- `fix`: Bug fix
- `docs`: Documentation changes
- `refactor`: Code restructuring without functional changes
- `test`: Test additions or modifications
- `chore`: Maintenance, dependencies, tooling
- `perf`: Performance improvements

**Examples:**
```
feat(scenarios): add portfolio upload scenario
fix(config): correct InfluxDB output URL
docs(architecture): update data flow diagram
refactor(validation): standardize assertion patterns
test(smoke): add session validation check
```

### 5. Pull Request Process

1. **Create PR** against the `main` branch
2. **Title** must follow conventional commit format
3. **Description** must include:
   - Purpose of change
   - Related issue/requirement
   - Testing performed
   - Screenshots/metrics if applicable (for performance changes)
4. **PR Checklist:**
   - [ ] Code follows project conventions and patterns
   - [ ] All existing tests pass (`k6 run tests/smoke/basic-validation.js`)
   - [ ] New scenarios include validation checks
   - [ ] Environment variables documented in `.env.example`
   - [ ] Configuration changes documented in config files
   - [ ] Documentation updated (if applicable)
   - [ ] Cross-platform scripts updated (both `.sh` and `.bat`)
   - [ ] Docker compatibility verified (if applicable)
5. **Review** requires at least one approval from a maintainer
6. **Merge** squash-merge with a cleaned commit message

## Coding Standards

### File Organization
```
tests/
  <test-type>/          # smoke, load, stress, spike, endurance, progressive
    <test-name>.js      # Single responsibility, named after test purpose
utils/
  scenarios/
    profile-scenarios.js  # All profile-related scenarios
    job-scenarios.js      # All job-related scenarios
  <utility>.js          # Single responsibility utilities
```

### JavaScript Conventions

**Use ES6 modules (import/export):**
```javascript
import { check } from 'k6';
import { scenarioFunction } from '../utils/scenarios/profile-scenarios.js';

export default function () {
    scenarioFunction();
}
```

**No CommonJS:** Do not use `require()` or `module.exports` — K6 uses a Go-based JS runtime with ES6 module support.

**Function naming (camelCase):**
```javascript
export function updatePositionTitle() { ... }       // correct
export function UpdatePositionTitle() { ... }       // incorrect
export function update_position_title() { ... }     // incorrect
```

**Constants and configuration (UPPER_SNAKE_CASE):**
```javascript
export const BASE_URL = 'https://api.example.com';
export const DEFAULT_TIMEOUT = 30000;
```

**Scenario function signature:**
```javascript
/**
 * @param {string} userId - The user identifier
 * @param {object} params - Optional parameters
 * @returns {void}
 */
export function scenarioName(userId, params = {}) {
    // Implementation
}
```

### Scenario Development Guidelines

1. **Self-contained**: Each scenario function should be independently executable
2. **Idempotent where possible**: Operations should be safe to repeat
3. **Graceful degradation**: Handle failures without breaking the test run
4. **Check responses**: Every HTTP request must have at least one assertion
5. **Use validation utilities**: Use `checkStatus200`, `checkTextPresent` from `utils/validation.js`
6. **No hardcoded credentials**: Use environment variables or config parameters
7. **No sensitive data in assertions**: Avoid logging passwords, tokens, or PII

### Configuration Standards

1. **Variables in `config/base-config.js`**: Default VU counts, base URLs, global parameters
2. **Execution config in `config/test-options.js`**: Scenarios, executors, stages, thresholds
3. **Environment-specific in `.env`**: Credentials, environment URLs (not committed to repo)
4. **Secrets**: Never commit secrets, API keys, or production credentials

### Error Handling Pattern
```javascript
// Good: graceful degradation with metric tracking
const res = http.get(url);
const checkResult = check(res, {
    'status is 200': (r) => r.status === 200,
});
if (!checkResult) {
    failedAssertions.add(1);
    console.warn(`Failed to load ${url}: status ${res.status}`);
}
```

## Adding New Test Data

1. Add CSV files to `tests/data/`
2. Register loader in `utils/data-loader.js`
3. Add fallback values for resilience
4. Update `validateTestData()` to include new data source
5. Document required format in `docs/SCENARIOS.md`

## Adding New Automation Scripts

1. Create both `.sh` (Linux/macOS) and `.bat` (Windows) versions
2. Follow existing script patterns for consistency
3. Test on both platforms
4. Add to `scripts/` directory
5. Document in relevant `docs/` file

## Performance Considerations

- Each VU consumes ~1-2 MB RAM locally; plan accordingly for 1000+ VU tests
- Use `--http-debug` only for development, not production test runs
- CSV data files are loaded into shared memory — avoid excessively large datasets
- Binary uploads share memory reference — ensure files are reasonable sizes
- Progressive tests should start with smoke validation first

## Testing Your Changes

Always verify changes at minimum with:
```bash
# 1. Syntax check
k6 run --dry-run tests/smoke/basic-validation.js

# 2. Single iteration check
k6 run --iterations 1 tests/smoke/basic-validation.js

# 3. Full smoke test
k6 run tests/smoke/basic-validation.js
```

For scenario changes:
```bash
# Test individual scenario
k6 run -e K6_SCENARIO=<your-scenario> tests/load/globalSourcing.js

# Check validation output
k6 run --iterations 3 -e K6_SCENARIO=<your-scenario> tests/load/globalSourcing.js --summary-export=verify.json
```

## Documentation

- Place new documentation in `docs/`
- Use Markdown with clear headings, code blocks, and tables
- Include code examples where applicable
- Keep line length under 100 characters where practical
- Update `docs/README.md` table of contents when adding new documents
- Reference related documents with relative links

## Getting Help

- Review existing documentation in `docs/`
- Check [K6 Documentation](https://k6.io/docs/) for runtime behavior
- Examine existing scenarios for implementation patterns
- Contact Innodata QA team for domain-specific questions
