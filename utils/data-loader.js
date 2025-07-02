import { SharedArray } from 'k6/data';

// Load CSV files (equivalent to JMeter CSV Data Set Config) with error handling
export const searchTerms = new SharedArray('searchTerms', function() {
    try {
        return open('C:/Users/J3D/jmeter/synergy_freelancer/csv/search_terms.csv')
            .split('\n')
            .map(line => line.trim())
            .filter(line => line.length > 0); // Filter out empty lines
    } catch (error) {
        console.error('Failed to load search_terms.csv:', error);
        return ['Java', 'Python', 'Data Entry']; // Provide fallback data
    }
});

export const jobs = new SharedArray('jobs', function() {
    try {
        return open('C:/Users/J3D/jmeter/synergy_freelancer/csv/jobs.csv')
            .split('\n')
            .map(line => line.trim())
            .filter(line => line.length > 0); // Filter out empty lines
    } catch (error) {
        console.error('Failed to load jobs.csv:', error);
        return ['123', '456', '789']; // Provide fallback job IDs
    }
});

// Preload file contents at init stage with error handling
export const preloadedFiles = {
    photo: null,
    document: null
};

try {
    preloadedFiles.photo = open('C:/Users/J3D/jmeter/synergy_freelancer/uploads/Glowing Violet Prism_simple_compose.png', 'b');
    console.log('Successfully loaded photo file');
} catch (error) {
    console.error('Failed to load photo file:', error);
    // Provide a minimal fallback if possible
    preloadedFiles.photo = new Uint8Array(100);
}

try {
    preloadedFiles.document = open('C:/Users/J3D/jmeter/synergy_freelancer/uploads/[Marvin_Marzon] CV 2025.pdf', 'b');
    console.log('Successfully loaded document file');
} catch (error) {
    console.error('Failed to load document file:', error);
    // Provide a minimal fallback if possible
    preloadedFiles.document = new Uint8Array(100);
}