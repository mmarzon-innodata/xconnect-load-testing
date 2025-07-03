import { sleep } from 'k6';

// Interval utility functions for adding realistic user behavior

/**
 * Add a random interval between 1-2 minutes
 */
export function addRandomInterval() {
    const intervalTime = Math.random() * 60 + 60; // Random between 60-120 seconds (1-2 minutes)
    console.log(`💤 User thinking time: ${Math.round(intervalTime)} seconds...`);
    sleep(intervalTime);
}

/**
 * Add a fixed 1-minute interval
 */
export function addOneMinuteInterval() {
    console.log(`💤 1-minute user break...`);
    sleep(60);
}

/**
 * Add a fixed 2-minute interval
 */
export function addTwoMinuteInterval() {
    console.log(`💤 2-minute user break...`);
    sleep(120);
}

/**
 * Add a custom interval
 * @param {number} seconds - Number of seconds to sleep
 */
export function addCustomInterval(seconds) {
    console.log(`💤 Custom interval: ${seconds} seconds...`);
    sleep(seconds);
}

/**
 * Add a random interval within a specified range
 * @param {number} minSeconds - Minimum seconds
 * @param {number} maxSeconds - Maximum seconds
 */
export function addRandomIntervalRange(minSeconds, maxSeconds) {
    const intervalTime = Math.random() * (maxSeconds - minSeconds) + minSeconds;
    console.log(`💤 Random interval: ${Math.round(intervalTime)} seconds...`);
    sleep(intervalTime);
}

/**
 * Add realistic user behavior intervals based on operation type
 * @param {string} operationType - Type of operation (read, write, complex)
 */
export function addRealisticInterval(operationType) {
    let intervalTime;
    
    switch(operationType) {
        case 'read':
            // Quick read operations - 30-90 seconds
            intervalTime = Math.random() * 60 + 30;
            break;
        case 'write':
            // Write operations - 60-180 seconds (users think more)
            intervalTime = Math.random() * 120 + 60;
            break;
        case 'complex':
            // Complex operations - 120-300 seconds (users need time)
            intervalTime = Math.random() * 180 + 120;
            break;
        default:
            // Default 1-2 minutes
            intervalTime = Math.random() * 60 + 60;
    }
    
    console.log(`💤 ${operationType} operation interval: ${Math.round(intervalTime)} seconds...`);
    sleep(intervalTime);
}