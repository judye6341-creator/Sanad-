// Initialize patient data from localStorage or default
let patientData = JSON.parse(localStorage.getItem('sanadPatientData')) || {
    name: "Jody Fathy El-Atar",
    age: "17 years old",
    condition: "Type 1 Diabetes",
    conditionNote: "Insulin-dependent",
    emergencyPhone: "+20 123 456 7890",
    secondaryContact: "+20 234 567 8901",
    bloodType: "O+",
    allergies: "Penicillin (Anaphylaxis), Sulfa Drugs"
};

// Password configuration
let passwordConfig = JSON.parse(localStorage.getItem('sanadPassword')) || {
    password: "1234", // Default password
    isLocked: true
};

// DOM Elements
const passwordOverlay = document.getElementById('password-protection');
const passwordInput = document.getElementById('medical-password');
const submitPasswordBtn = document.getElementById('submit-password');
const editInfoBtn = document.getElementById('edit-info-btn');
const editModal = document.getElementById('edit-modal');
const saveChangesBtn = document.getElementById('save-changes');
const emergencyBtn = document.getElementById('emergency-btn');
const alertModal = document.getElementById('alert-modal');
const medicalHistoryBtn = document.getElementById('medical-history-btn');
const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');
const closeModalBtns = document.querySelectorAll('.modal-close, .modal-close-btn');

// Display elements
const displayElements = {
    name: document.getElementById('display-name'),
    age: document.getElementById('display-age'),
    condition: document.getElementById('display-condition'),
    conditionNote: document.getElementById('display-condition-note'),
    bloodType: document.getElementById('display-blood-type'),
    bloodTypeFooter: document.getElementById('display-blood-type-footer'),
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
    bloodType: document.getElementById('blood-type')
};

// Initialize the application
function initializeApp() {
    // Check password protection
    if (passwordConfig.isLocked) {
        passwordOverlay.classList.add('active');
    } else {
        passwordOverlay.classList.remove('active');
    }
    
    // Load patient data
    loadPatientData();
    
    // Set up event listeners
    setupEventListeners();
    
    // Update time in emergency alert
    updateCurrentTime();
}

// Load patient data into display
function loadPatientData() {
    // Update display elements
    displayElements.name.textContent = patientData.name;
    displayElements.age.textContent = patientData.age;
    displayElements.condition.textContent = patientData.condition;
    displayElements.conditionNote.textContent = patientData.conditionNote;
    displayElements.bloodType.textContent = patientData.bloodType;
    displayElements.bloodTypeFooter.textContent = patientData.bloodType;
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
        allergies: formElements.allergies.value
    };
    
    localStorage.setItem('sanadPatientData', JSON.stringify(patientData));
    loadPatientData(); // Refresh display
}

// Set up event listeners
function setupEventListeners() {
    // Password submission
    submitPasswordBtn.addEventListener('click', checkPassword);
    passwordInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') checkPassword();
    });
    
    // Navigation
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            const page = link.getAttribute('data-page');
            if (page) {
                // Remove active class from all links and pages
                navLinks.forEach(l => l.classList.remove('active'));
                pages.forEach(p => p.classList.remove('active'));
                
                // Add active class to clicked link and corresponding page
                link.classList.add('active');
                document.getElementById(`${page}-page`).classList.add('active');
            }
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
        showNotification('Information updated successfully!');
    });
    
    // Emergency button
    emergencyBtn.addEventListener('click', () => {
        alertModal.classList.add('active');
        updateCurrentTime();
        
        // Simulate sending emergency alert
        simulateEmergencyAlert();
    });
    
    // Medical history button
    medicalHistoryBtn.addEventListener('click', () => {
        // Navigate to medical page
        navLinks.forEach(l => l.classList.remove('active'));
        pages.forEach(p => p.classList.remove('active'));
        
        document.querySelector('[data-page="medical"]').classList.add('active');
        document.getElementById('medical-page').classList.add('active');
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
}

// Check password
function checkPassword() {
    const enteredPassword = passwordInput.value;
    
    if (enteredPassword === passwordConfig.password) {
        passwordOverlay.classList.remove('active');
        passwordInput.value = '';
        showNotification('Medical information unlocked successfully!');
        
        // Optionally save unlocked state for session
        sessionStorage.setItem('sanadUnlocked', 'true');
    } else {
        passwordInput.style.borderColor = '#f56565';
        passwordInput.style.animation = 'shake 0.5s ease-in-out';
        
        setTimeout(() => {
            passwordInput.style.borderColor = '#e2e8f0';
            passwordInput.style.animation = '';
        }, 500);
        
        showNotification('Incorrect password. Please try again.', 'error');
    }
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
    // For now, we'll just log and show a notification
    showNotification('Emergency alert has been sent to all contacts!');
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
        z-index: 1001;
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
            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                25% { transform: translateX(-10px); }
                75% { transform: translateX(10px); }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Function to change password (can be called from console or settings page)
function changePassword(newPassword) {
    passwordConfig.password = newPassword;
    localStorage.setItem('sanadPassword', JSON.stringify(passwordConfig));
    showNotification('Password changed successfully!');
}

// Function to toggle password protection
function togglePasswordProtection(enabled) {
    passwordConfig.isLocked = enabled;
    localStorage.setItem('sanadPassword', JSON.stringify(passwordConfig));
    
    if (!enabled) {
        passwordOverlay.classList.remove('active');
    } else {
        // Only show if not in current session
        if (!sessionStorage.getItem('sanadUnlocked')) {
            passwordOverlay.classList.add('active');
        }
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeApp);

// Export functions for global access (for debugging/testing)
window.sanad = {
    changePassword,
    togglePasswordProtection,
    getPatientData: () => patientData,
    setPatientData: (data) => {
        patientData = { ...patientData, ...data };
        localStorage.setItem('sanadPatientData', JSON.stringify(patientData));
        loadPatientData();
        showNotification('Patient data updated!');
    }
};