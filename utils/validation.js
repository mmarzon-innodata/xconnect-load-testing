import { check } from 'k6';
import { failedAssertions, successRate, responseTime } from './metrics.js';

// Common check functions
export function checkStatus200(response) {
    const passed = check(response, {
        'Status is 200': (r) => r.status === 200,
    });
    successRate.add(passed);
    if (!passed) failedAssertions.add(1);
    responseTime.add(response.timings.duration);
    return passed;
}

export function checkTextPresent(response, text, checkName = `Response contains '${text}'`) {
    const passed = check(response, {
        [checkName]: (r) => r.body.includes(text),
    });
    if (!passed) failedAssertions.add(1);
    return passed;
}

export function checkTextNotPresent(response, text, checkName = `Response does not contain '${text}'`) {
    const passed = check(response, {
        [checkName]: (r) => !r.body.includes(text),
    });
    if (!passed) failedAssertions.add(1);
    return passed;
}