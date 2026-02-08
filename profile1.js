// Initialize patient data from localStorage or default
let patientData = JSON.parse(localStorage.getItem('sanadPatientData')) || {
    name: "Jody Fathy El-Atar",
    age: "17 years old",
    condition: "Type 1 Diabetes",
    conditionNote: "Insulin-dependent",
    emergencyPhone: "+20 123 456 7890",
    secondaryContact: "+20 234 567 8901",
    bloodType: "O+",
    allergies: "Penicillin (Anaphylaxis), Sulfa Drugs",
    medications: "Insulin Apidra (Rapid-acting) - Before meals\nInsulin Tojou (Long-acting) - 40 units nightly\nGlucagon Emergency Kit y",
    doctorNotes: "Patient manages diabetes well with support from family. HbA1c consistently below 8% for past 3 years. Using Dexcom G6 CGM with good compliance."
};

// DOM Elements
const editInfoBtn = document.getElementById('edit-info-btn');
const editModal = document.getElementById('edit-modal');
const saveChangesBtn = document.getElementById('save-changes');
const emergencyBtn = document.getElementById('emergency-btn');
const alertModal = document.getElementById('alert-modal');
const logoutBtn = document.getElementById('logout-btn');
const navButtons = document.querySelectorAll('.dashboard-nav-btn');
const sections = document.querySelectorAll('.dashboard-section-content');
const closeModalBtns = document.querySelectorAll('.modal-close, .modal-close-btn');

// Display elements
const displayElements = {
    name: document.getElementById('display-name'),
    age: document.getElementById('display-age'),
    condition: document.getElementById('display-condition'),
    conditionNote: document.getElementById('display-condition-note'),
    bloodType: document.getElementById('display-blood-type'),
    bloodTypeMedical: document.getElementById('display-blood-type-medical'),
    phone: document.getElementById('display-phone'),
    allergies: document.getElementById('display-allergies'),
    contact1: document.getElementById('display-contact-1'),
    contact2: document.getElementById('display-contact-2'),
    alertContact1: document.getElementById('alert-contact-1'),
    alertContact2: document.getElementById('alert-contact-2'),
    alertPatientName: document.getElementById('alert-patient-name')
};

// Form elements
const formElements = {
    name: document.getElementById('patient-name'),
    age: document.getElementById('patient-age'),
    condition: document.getElementById('medical-condition'),
    phone: document.getElementById('emergency-phone'),
    secondaryContact: document.getElementById('secondary-contact'),
    allergies: document.getElementById('allergies'),
    bloodType: document.getElementById('blood-type'),
    medications: document.getElementById('medications'),
    doctorNotes: document.getElementById('doctor-notes')
};

// Initialize the application
function initializeApp() {
    // Load patient data
    loadPatientData();
    
    // Set up event listeners
    setupEventListeners();
    
    // Update time in emergency alert
    updateCurrentTime();
    
    // Check if user is logged in (simulated)
    checkAuthStatus();
}

// Check authentication status
function checkAuthStatus() {
    // In a real app, this would check with your backend
    const isLoggedIn = localStorage.getItem('sanadLoggedIn') === 'true';
    
    if (!isLoggedIn) {
        // Redirect to login page (simulated)
        console.log('User not logged in, redirecting...');
        // window.location.href = 'login.html';
    }
}

// Load patient data into display
function loadPatientData() {
    // Update display elements
    displayElements.name.textContent = patientData.name;
    displayElements.age.textContent = patientData.age;
    displayElements.condition.textContent = patientData.condition;
    displayElements.conditionNote.textContent = patientData.conditionNote;
    displayElements.bloodType.textContent = patientData.bloodType;
    displayElements.bloodTypeMedical.textContent = patientData.bloodType;
    displayElements.phone.textContent = patientData.emergencyPhone;
    displayElements.phone.href = `tel:${patientData.emergencyPhone}`;
    displayElements.allergies.textContent = patientData.allergies;
    displayElements.contact1.textContent = patientData.emergencyPhone;
    displayElements.contact2.textContent = patientData.secondaryContact;
    displayElements.alertContact1.textContent = patientData.emergencyPhone;
    displayElements.alertContact2.textContent = patientData.secondaryContact;
    displayElements.alertPatientName.textContent = patientData.name;
    
    // Update form elements
    formElements.name.value = patientData.name;
    formElements.age.value = patientData.age;
    formElements.condition.value = patientData.condition;
    formElements.phone.value = patientData.emergencyPhone;
    formElements.secondaryContact.value = patientData.secondaryContact;
    formElements.allergies.value = patientData.allergies;
    formElements.bloodType.value = patientData.bloodType;
    formElements.medications.value = patientData.medications;
    formElements.doctorNotes.value = patientData.doctorNotes;
}

// Save patient data to localStorage
function savePatientData() {
    patientData = {
        name: formElements.name.value,
        age: formElements.age.value,
        condition: formElements.condition.value,
        conditionNote: "Insulin-dependent", // You can add input for this too
        emergencyPhone: formElements.phone.value,
        secondaryContact: formElements.secondaryContact.value,
        bloodType: formElements.bloodType.value,
        allergies: formElements.allergies.value,
        medications: formElements.medications.value,
        doctorNotes: formElements.doctorNotes.value
    };
    
    localStorage.setItem('sanadPatientData', JSON.stringify(patientData));
    loadPatientData(); // Refresh display
    showNotification('Information updated successfully!', 'success');
}

// Set up event listeners
function setupEventListeners() {
    // Navigation buttons
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const section = btn.getAttribute('data-section');
            
            // Remove active class from all buttons and sections
            navButtons.forEach(b => b.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked button and corresponding section
            btn.classList.add('active');
            document.getElementById(`${section}-section`).classList.add('active');
        });
    });
    
    // Edit info button
    editInfoBtn.addEventListener('click', () => {
        editModal.classList.add('active');
    });
    
    // Save changes button
    saveChangesBtn.addEventListener('click', () => {
        savePatientData();
        editModal.classList.remove('active');
    });
    
    // Emergency button
    emergencyBtn.addEventListener('click', () => {
        alertModal.classList.add('active');
        updateCurrentTime();
        
        // Simulate sending emergency alert
        simulateEmergencyAlert();
    });
    
    // Logout button
    logoutBtn.addEventListener('click', () => {
        localStorage.setItem('sanadLoggedIn', 'false');
        showNotification('Logged out successfully!', 'success');
        setTimeout(() => {
            // window.location.href = 'login.html';
            console.log('Redirecting to login page...');
        }, 1500);
    });
    
    // Close modals
    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            editModal.classList.remove('active');
            alertModal.classList.remove('active');
        });
    });
    
    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === editModal) {
            editModal.classList.remove('active');
        }
        if (e.target === alertModal) {
            alertModal.classList.remove('active');
        }
    });
    
    // Navigation menu items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            // Remove active class from all items
            navItems.forEach(i => i.classList.remove('active'));
            // Add active class to clicked item
            e.target.classList.add('active');
        });
    });
}

// Update current time in emergency alert
function updateCurrentTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    const dateString = now.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    document.getElementById('current-time').textContent = `${dateString} at ${timeString}`;
}

// Simulate emergency alert
function simulateEmergencyAlert() {
    console.log('Emergency alert triggered for:', patientData.name);
    console.log('Sending notifications to:');
    console.log('1. Primary Guardian:', patientData.emergencyPhone);
    console.log('2. Secondary Contact:', patientData.secondaryContact);
    
    // In a real implementation, this would make API calls to send SMS/email alerts
    showNotification('Emergency alert has been sent to all contacts!', 'success');
}

// Show notification
function showNotification(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? '#38a169' : '#f56565'};
        color: white;
        border-radius: 10px;
        display: flex;
        align-items: center;
        gap: 10px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
    `;
    
    // Add animation keyframes
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Simulate login (for testing)
function simulateLogin() {
    localStorage.setItem('sanadLoggedIn', 'true');
    showNotification('Welcome to Sanad Dashboard!', 'success');
}

// Export functions for global access (for debugging/testing)
window.sanadDashboard = {
    savePatientData,
    simulateLogin,
    getPatientData: () => patientData,
    showNotification
};

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeApp);

// Auto-login for demo purposes (remove in production)
window.addEventListener('load', () => {
    simulateLogin();
});