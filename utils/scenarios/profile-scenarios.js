import http from 'k6/http';
import { group, sleep } from 'k6';
import { checkStatus200, checkTextPresent, checkTextNotPresent } from '../validation.js';
import { commonHeaders, formHeaders } from '../headers.js';
import { preloadedFiles } from '../data-loader.js';

export function userProfileLanding(baseUrl, cookies) {
    group('Scenario - [Freelancer Profile] User Profile Landing', function() {
        const response = http.get(`${baseUrl}/GlobalSourcing/UserProfile`, {
            headers: commonHeaders,
            cookies: cookies,
        });
        
        checkStatus200(response);
        // More resilient check for CV upload functionality
        checkTextPresent(response, 'Upload your CV', 'CV upload functionality is present');
        checkTextPresent(response, 'UserProfile', 'User profile page is loaded');
    });
}

export function updatePositionTitle(baseUrl, cookies, userId) {
    group('Scenario - [Freelancer Profile] Update Position Title', function() {
        const payload = `PositionTitle=JMeter%20Sample%20Thread: ${__VU}&UserId=${userId}`;
        
        const response = http.post(
            `${baseUrl}/GlobalSourcing/controller/UpdatePositionTitle.php`,
            payload,
            {
                headers: formHeaders,
                cookies: cookies,
            }
        );
        
        checkStatus200(response);
        checkTextNotPresent(response, '<b>Warning</b');
    });
}

export function uploadPhoto(baseUrl, cookies) {
    group('Scenario - [Freelancer Profile] Upload Photo', function() {
        // Use preloaded photo file
        
        const data = {
            photo: http.file(preloadedFiles.photo, 'Glowing Violet Prism_simple_compose.png', 'image/png')
        };
        
        const response = http.post(
            `${baseUrl}/GlobalSourcing/controller/uploadPhoto.php`,
            data,
            {
                headers: commonHeaders,
                cookies: cookies,
            }
        );
        
        checkStatus200(response);
        checkTextPresent(response, 'Upload successful!');
    });
}

export function seePublicView(baseUrl, cookies, freelanceId) {
    group('Scenario - [Freelancer Profile] See Public View', function() {
        const response = http.get(
            `${baseUrl}/GlobalSourcing/ProfileView?FreelancerId=${freelanceId}`,
            {
                headers: commonHeaders,
                cookies: cookies,
            }
        );
        
        checkStatus200(response);
        checkTextPresent(response, '<div class="card-body box-profile">');
        checkTextNotPresent(response, '<b>Warning</b');
    });
}

export function updateProfileOverview(baseUrl, cookies, userId) {
    group('Scenario - [Freelancer Profile] Update Profile Overview', function() {
        const payload = `ProfileOverview=JMeter%20Tests%20Thread%3A%20${__VU}&UserId=${userId}`;
        
        const response = http.post(
            `${baseUrl}/GlobalSourcing/controller/UpdateProfileOverview.php`,
            payload,
            {
                headers: formHeaders,
                cookies: cookies,
            }
        );
        
        checkStatus200(response);
        checkTextNotPresent(response, '<b>Warning</b');
    });
}

export function manageLanguage(baseUrl, cookies, freelanceId) {
    group('Scenario - [Freelancer Profile] Add Language', function() {
        // First load existing languages
        let response = http.post(
            `${baseUrl}/GlobalSourcing/controller/LoadLanguage.php`,
            `FreelancerID=${freelanceId}`,
            {
                headers: formHeaders,
                cookies: cookies,
            }
        );
        
        checkStatus200(response);
        checkTextNotPresent(response, '<b>Warning</b');
        
        // Add a new language
        response = http.post(
            `${baseUrl}/GlobalSourcing/controller/AddLanguage.php`,
            `FreelancerID=${freelanceId}&Language=Chinese&Proficiency=CEFR-level%20C2%20(proficiency)&Native=Native&RefId=`,
            {
                headers: formHeaders,
                cookies: cookies,
            }
        );
        
        checkStatus200(response);
        checkTextNotPresent(response, '<b>Warning</b');
        
        // Load languages again to verify
        response = http.post(
            `${baseUrl}/GlobalSourcing/controller/LoadLanguage.php`,
            `FreelancerID=${freelanceId}`,
            {
                headers: formHeaders,
                cookies: cookies,
            }
        );
        
        checkStatus200(response);
        checkTextNotPresent(response, '<b>Warning</b');
    });
}

export function updateWorkPreference(baseUrl, cookies, freelanceId) {
    group('Scenario - [Freelancer Profile] Update Work Preference', function() {
        const formData = {
            nFreelancerID: freelanceId,
            Availability: '8',
            Schedule: `Weekdays thread: ${__VU}`,
            Rate: '8',
            RatePref: 'per Hour',
            Negotiable: 'on',
            'interests[]': ['60', '22', '59', '67', '68'],
            Others: '',
            CurrentEmployee: ''
        };
        
        const response = http.post(
            `${baseUrl}/GlobalSourcing/Controller/UpdateWorkPref.php`,
            formData,
            {
                headers: commonHeaders,
                cookies: cookies,
            }
        );
        
        checkStatus200(response);
        checkTextPresent(response, 'The record is successfully updated!');
    });
}

export function addEducation(baseUrl, cookies, freelanceId) {
    group('Scenario - [Freelancer Profile] Add Education', function() {
        // First load existing education
        let response = http.post(
            `${baseUrl}/GlobalSourcing/controller/LoadEducation.php`,
            `FreelancerID=${freelanceId}`,
            {
                headers: formHeaders,
                cookies: cookies,
            }
        );
        
        checkStatus200(response);
        checkTextNotPresent(response, '<b>Warning</b');
        
        // Add new education
        response = http.post(
            `${baseUrl}/GlobalSourcing/controller/AddEducation.php`,
            `FreelancerID=${freelanceId}&School=Western%20Mindanao%20State%20University&Address=Zamboanga%20City&YearGraduated=2019&Level=Bachelor&GPA=&Field=Information%20Technology&Major=Computer%20Science&Course=BS%20in%20Computer%20Science&RefId=&AutoGenerated=0`,
            {
                headers: formHeaders,
                cookies: cookies,
            }
        );
        
        checkStatus200(response);
        
        // Load education again to verify
        response = http.post(
            `${baseUrl}/GlobalSourcing/controller/LoadEducation.php`,
            `FreelancerID=${freelanceId}`,
            {
                headers: formHeaders,
                cookies: cookies,
            }
        );
        
        checkStatus200(response);
        checkTextNotPresent(response, '<b>Warning</b');
    });
}

export function updateBankInfo(baseUrl, cookies, freelanceId) {
    group('Scenario - [Freelancer Profile] Update Bank Info', function() {
        const formData = {
            BFreelancerID: freelanceId,
            BeneficiaryName: `JMeter Test thread: ${__VU}`,
            BeneficiaryAddress: 'Sample JMeter Test',
            AccountNo: '000000',
            BankName: 'JMeter Test',
            BankAddress: 'JMeter Test',
            SwiftCode: 'JK5'
        };
        
        const response = http.post(
            `${baseUrl}/GlobalSourcing/Controller/UpdateBeneficiary.php`,
            formData,
            {
                headers: commonHeaders,
                cookies: cookies,
            }
        );
        
        checkStatus200(response);
        checkTextPresent(response, 'The record is successfully updated!');
    });
}

export function addDocuments(baseUrl, cookies, freelanceId) {
    group('Scenario - [Freelancer Profile] Add Documents', function() {
        // First load existing documents
        let response = http.post(
            `${baseUrl}/GlobalSourcing/controller/LoadDocument.php`,
            `FreelancerID=${freelanceId}`,
            {
                headers: formHeaders,
                cookies: cookies,
            }
        );
        
        checkStatus200(response);
        checkTextPresent(response, '<button type=\'button\' class=\'btn btn-danger\' onclick=\'DeleteDocument');
        
        // Upload new document
        // Use preloaded document file
        
        const formData = {
            Sourcefile: http.file(preloadedFiles.document, '[Marvin_Marzon] CV 2025.pdf', 'application/pdf'),
            DocType: 'NDA',
            ValidityDate: '2029-05-09',
            FileName: '[Marvin_Marzon] CV 2025.pdf',
            FreelancerID: freelanceId
        };
        
        response = http.post(
            `${baseUrl}/GlobalSourcing/controller/UploadAndRegister.php`,
            formData,
            {
                headers: commonHeaders,
                cookies: cookies,
            }
        );
        
        checkStatus200(response);
        checkTextNotPresent(response, '<b>Warning</b');
        
        // Load documents again to verify
        response = http.post(
            `${baseUrl}/GlobalSourcing/controller/LoadDocument.php`,
            `FreelancerID=${freelanceId}`,
            {
                headers: formHeaders,
                cookies: cookies,
            }
        );
        
        checkStatus200(response);
        checkTextPresent(response, '<button type=\'button\' class=\'btn btn-danger\' onclick=\'DeleteDocument');
    });
}

export function saveToICAP(baseUrl, cookies, freelanceId) {
    group('Scenario - [Freelancer Profile] Save to ICAP', function() {
        const response = http.post(
            `${baseUrl}/GlobalSourcing/controller/savetoICAP.php`,
            `FreelancerID=${freelanceId}`,
            {
                headers: formHeaders,
                cookies: cookies,
            }
        );
        
        checkStatus200(response);
        checkTextNotPresent(response, '<b>Warning</b');
    });
}