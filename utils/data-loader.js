import { SharedArray } from 'k6/data';

// Load CSV files from local data directory with error handling
export const searchTerms = new SharedArray('searchTerms', function() {
    try {
        return open('./data/search_terms.csv')
            .split('\n')
            .map(line => line.trim())
            .filter(line => line.length > 0); // Filter out empty lines
    } catch (error) {
        console.error('Failed to load data/search_terms.csv:', error);
        // Provide fallback data based on your test data
        return ['a', 'i', 'o', 'Annotator', 'Software', 'Test'];
    }
});

export const jobs = new SharedArray('jobs', function() {
    try {
        return open('./data/jobs.csv')
            .split('\n')
            .map(line => line.trim())
            .filter(line => line.length > 0); // Filter out empty lines
    } catch (error) {
        console.error('Failed to load data/jobs.csv:', error);
        // Provide fallback data based on your test data
        return ['265', '239', '238', '230', '240'];
    }
});

// Preload file contents at init stage with error handling
export const preloadedFiles = {
    photo: null,
    document: null
};

// Try to load files from multiple possible locations
const possiblePhotoPaths = [
    './data/uploads/Glowing Violet Prism_simple_compose.png',
    './uploads/Glowing Violet Prism_simple_compose.png',
    'C:/Users/J3D/jmeter/synergy_freelancer/uploads/Glowing Violet Prism_simple_compose.png'
];

const possibleDocumentPaths = [
    './data/uploads/[Marvin_Marzon] CV 2025.pdf',
    './uploads/[Marvin_Marzon] CV 2025.pdf',
    'C:/Users/J3D/jmeter/synergy_freelancer/uploads/[Marvin_Marzon] CV 2025.pdf'
];

// Try to load photo file from multiple locations
for (const path of possiblePhotoPaths) {
    try {
        preloadedFiles.photo = open(path, 'b');
        console.log(`Successfully loaded photo file from: ${path}`);
        break;
    } catch (error) {
        console.warn(`Failed to load photo from ${path}:`, error.message);
    }
}

// If no photo file found, create a minimal fallback
if (!preloadedFiles.photo) {
    console.warn('No photo file found, using minimal fallback');
    preloadedFiles.photo = new Uint8Array(100);
}

// Try to load document file from multiple locations
for (const path of possibleDocumentPaths) {
    try {
        preloadedFiles.document = open(path, 'b');
        console.log(`Successfully loaded document file from: ${path}`);
        break;
    } catch (error) {
        console.warn(`Failed to load document from ${path}:`, error.message);
    }
}

// If no document file found, create a minimal fallback
if (!preloadedFiles.document) {
    console.warn('No document file found, using minimal fallback');
    preloadedFiles.document = new Uint8Array(100);
}

// Export data validation function
export function validateTestData() {
    console.log('=== Test Data Validation ===');
    console.log(`Search terms loaded: ${searchTerms.length} items`);
    console.log(`Search terms: ${searchTerms.join(', ')}`);
    console.log(`Job IDs loaded: ${jobs.length} items`);
    console.log(`Job IDs: ${jobs.join(', ')}`);
    console.log(`Photo file loaded: ${preloadedFiles.photo ? 'Yes' : 'No'}`);
    console.log(`Document file loaded: ${preloadedFiles.document ? 'Yes' : 'No'}`);
    console.log('============================');
}