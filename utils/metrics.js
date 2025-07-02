import { Counter, Rate, Trend } from 'k6/metrics';

// Define custom metrics
export const failedAssertions = new Counter('failed_assertions');
export const successRate = new Rate('success_rate');
export const responseTime = new Trend('response_time');

// Function to generate a timestamp for file naming
export function getTimestamp() {
    const now = new Date();
    return `${now.getFullYear()}${String(now.getMonth() + 1)
        .padStart(2, '0')}${String(now.getDate())
            .padStart(2, '0')}_${String(now.getHours())
                .padStart(2, '0')}${String(now.getMinutes())
                    .padStart(2, '0')}${String(now.getSeconds()).padStart(2, '0')}`;
}