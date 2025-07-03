# Test Scenarios Documentation

## Profile Scenarios

### User Profile Landing
- **Function**: `userProfileLanding()`
- **Purpose**: Tests the main profile landing page
- **Validations**: 
  - Status 200 response
  - CV upload functionality present
  - UserProfile page loaded correctly

### Update Position Title
- **Function**: `updatePositionTitle()`
- **Purpose**: Tests updating freelancer position title
- **Validations**:
  - Status 200 response
  - No warning messages

### Upload Photo
- **Function**: `uploadPhoto()`
- **Purpose**: Tests photo upload functionality
- **Validations**:
  - Status 200 response
  - Upload successful message

### See Public View
- **Function**: `seePublicView()`
- **Purpose**: Tests public profile view
- **Validations**:
  - Status 200 response
  - Profile card elements present
  - No warning messages

### Update Profile Overview
- **Function**: `updateProfileOverview()`
- **Purpose**: Tests profile overview updates
- **Validations**:
  - Status 200 response
  - No warning messages

### Manage Language
- **Function**: `manageLanguage()`
- **Purpose**: Tests language management (load, add, verify)
- **Validations**:
  - All requests return status 200
  - No warning messages

### Update Work Preference
- **Function**: `updateWorkPreference()`
- **Purpose**: Tests work preference updates
- **Validations**:
  - Status 200 response
  - Success message present

### Add Education
- **Function**: `addEducation()`
- **Purpose**: Tests education management
- **Validations**:
  - Load, add, and verify operations successful
  - No warning messages

### Update Bank Info
- **Function**: `updateBankInfo()`
- **Purpose**: Tests bank information updates
- **Validations**:
  - Status 200 response
  - Success message present

### Add Documents
- **Function**: `addDocuments()`
- **Purpose**: Tests document upload and management
- **Validations**:
  - Document loading successful
  - Upload successful
  - Verification successful

### Save to ICAP
- **Function**: `saveToICAP()`
- **Purpose**: Tests saving profile to ICAP system
- **Validations**:
  - Status 200 response
  - No warning messages

## Job Scenarios

### Find Work Landing
- **Function**: `findWorkLanding()`
- **Purpose**: Tests the main job dashboard with all AJAX calls
- **Features**:
  - Main dashboard loading
  - Parallel job data requests
  - Notification polling
  - Message status updates
- **Validations**:
  - Main page loads successfully
  - Navigation elements present
  - All batch requests successful
  - No error indicators

### Search Jobs
- **Function**: `searchJobs()`
- **Purpose**: Tests job search functionality
- **Features**:
  - Random search term selection from CSV
  - Pagination support
- **Validations**:
  - Status 200 response
  - Records present in response

### Get Job Info
- **Function**: `getJobInfo()`
- **Purpose**: Tests job information retrieval
- **Features**:
  - Random job ID selection
  - JSON response parsing
  - Comprehensive error handling
- **Validations**:
  - Status 200 response
  - Valid JSON structure
  - Expected properties present

### Apply Job
- **Function**: `applyJob()`
- **Purpose**: Tests job application submission
- **Validations**:
  - Status 200 response
  - Application sent confirmation

### Save Job
- **Function**: `saveJob()`
- **Purpose**: Tests job saving functionality
- **Validations**:
  - Status 200 response
  - Job saved confirmation

## Data Requirements

### CSV Files
- `search_terms.csv`: Search terms for job search testing
- `jobs.csv`: Job IDs for job-related operations
- `user_profiles.csv`: User profile data for multi-user testing

### Upload Files
- Photo file: `Glowing Violet Prism_simple_compose.png`
- Document file: `[Marvin_Marzon] CV 2025.pdf`

## Error Handling

All scenarios include comprehensive error handling:
- File loading fallbacks
- Network error handling
- Response validation
- Graceful degradation
- Detailed logging for debugging

---

**Framework Version**: 1.0  
**Documentation**: [Complete Docs](docs/README.md)  
**Maintained By**: Innodata QA Team