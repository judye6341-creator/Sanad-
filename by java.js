// Chronic Diseases Data
const chronicDiseases = {
    "diabetes": {
        name: "Type 1 Diabetes",
        instructionSection: "instructions-diabetes",
        color: "#ff6b6b",
        icon: "fas fa-syringe",
        description: "Insulin-dependent diabetes",
        instructions: {
            conscious: {
                low: [
                    "Ask patient if they can swallow safely",
                    "Give 15-20g of fast-acting carbohydrates",
                    "Wait 15 minutes, then recheck blood sugar",
                    "Repeat if blood sugar remains below 70 mg/dL"
                ],
                high: [
                    "Check for ketones if possible",
                    "If ketones present, seek immediate medical help",
                    "Encourage water if patient can drink safely",
                    "Do NOT give insulin unless directed"
                ]
            },
            unconscious: {
                do: [
                    "Call emergency services",
                    "Check airway, breathing, and circulation",
                    "Check for medical alert jewelry",
                    "If trained, administer glucagon if available"
                ],
                dont: [
                    "Do NOT give anything by mouth",
                    "Do NOT administer insulin",
                    "Do NOT attempt to check blood sugar if it causes delay"
                ]
            }
        }
    },
    "hypertension": {
        name: "Hypertension",
        instructionSection: "instructions-hypertension",
        color: "#4d96ff",
        icon: "fas fa-heartbeat",
        description: "Chronic high blood pressure",
        instructions: {
            conscious: {
                crisis: [
                    "Have patient sit or lie down",
                    "Check blood pressure if possible",
                    "Do NOT give any medication unless prescribed",
                    "Monitor for symptoms of stroke or heart attack"
                ],
                normal: [
                    "Keep patient calm and relaxed",
                    "Avoid caffeine or stimulants",
                    "Monitor breathing and pulse",
                    "Seek medical advice if symptoms worsen"
                ]
            },
            unconscious: {
                do: [
                    "Call emergency services immediately",
                    "Check airway, breathing, and circulation",
                    "Place patient in recovery position",
                    "Monitor vital signs until help arrives"
                ],
                dont: [
                    "Do NOT give any medication",
                    "Do NOT elevate head too much",
                    "Do NOT give anything by mouth",
                    "Do NOT leave patient unattended"
                ]
            }
        }
    },
    "asthma": {
        name: "Asthma",
        instructionSection: "instructions-asthma",
        color: "#6bcf7f",
        icon: "fas fa-lungs",
        description: "Allergic asthma",
        instructions: {
            conscious: {
                mild: [
                    "Help patient use their inhaler",
                    "Have them sit upright",
                    "Loosen tight clothing",
                    "Stay calm and reassure the patient"
                ],
                severe: [
                    "Call emergency services if symptoms worsen",
                    "Use spacer with inhaler if available",
                    "Monitor breathing rate and effort",
                    "Prepare emergency medications if prescribed"
                ]
            },
            unconscious: {
                do: [
                    "Call emergency services immediately",
                    "Check airway for obstruction",
                    "Begin CPR if not breathing",
                    "Administer emergency inhaler if trained"
                ],
                dont: [
                    "Do NOT give anything by mouth",
                    "Do NOT force them to lie down",
                    "Do NOT use expired medications",
                    "Do NOT delay calling for help"
                ]
            }
        }
    },
    "heart": {
        name: "Heart Disease",
        instructionSection: "instructions-heart",
        color: "#ff4757",
        icon: "fas fa-heart",
        description: "Cardiovascular disease",
        instructions: {
            conscious: {
                pain: [
                    "Help patient take prescribed nitroglycerin",
                    "Have them sit or lie down",
                    "Call emergency services",
                    "Monitor pulse and breathing"
                ],
                normal: [
                    "Keep patient calm and comfortable",
                    "Avoid any physical exertion",
                    "Monitor for chest pain or shortness of breath",
                    "Have emergency numbers ready"
                ]
            },
            unconscious: {
                do: [
                    "Call emergency services immediately",
                    "Begin CPR if no pulse",
                    "Use AED if available",
                    "Monitor breathing until help arrives"
                ],
                dont: [
                    "Do NOT give anything by mouth",
                    "Do NOT leave patient unattended",
                    "Do NOT wait to call for help",
                    "Do NOT give medications unless prescribed"
                ]
            }
        }
    },
    "epilepsy": {
        name: "Epilepsy",
        instructionSection: "instructions-epilepsy",
        color: "#a55eea",
        icon: "fas fa-brain",
        description: "Seizure disorder",
        instructions: {
            seizure: {
                during: [
                    "Move dangerous objects away",
                    "Place something soft under head",
                    "Do NOT restrain the person",
                    "Time the seizure duration"
                ],
                after: [
                    "Turn person onto their side",
                    "Stay with them until fully awake",
                    "Do NOT give anything to drink until fully alert",
                    "Check for injuries"
                ]
            },
            emergency: {
                do: [
                    "Call emergency services if seizure lasts more than 5 minutes",
                    "Call if second seizure occurs",
                    "Call if injured during seizure",
                    "Call if pregnant or diabetic"
                ],
                dont: [
                    "Do NOT put anything in their mouth",
                    "Do NOT hold them down",
                    "Do NOT give water or pills",
                    "Do NOT leave them unattended"
                ]
            }
        }
    }
};

// Global Variables
let selectedDiseases = [];

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeChronicDiseases();
    setupEventListeners();
    loadSavedData();
    setupDashboardNavigation();
    setupModalFunctionality();
    setupEmergencyButton();
    initializeFormData(); // تحميل البيانات في النموذج
});

// تحميل البيانات في حقول النموذج
function initializeFormData() {
    // تحميل البيانات المحفوظة من localStorage
    const savedData = localStorage.getItem('emergencyData');
    if (savedData) {
        const data = JSON.parse(savedData);
        
        // تعبئة حقول النموذج
        if (data['patient-name']) {
            document.getElementById('patient-name').value = data['patient-name'];
        }
        if (data['patient-age']) {
            document.getElementById('patient-age').value = data['patient-age'];
        }
        if (data['emergency-phone']) {
            document.getElementById('emergency-phone').value = data['emergency-phone'];
        }
        if (data['secondary-contact']) {
            document.getElementById('secondary-contact').value = data['secondary-contact'];
        }
        if (data['allergies']) {
            document.getElementById('allergies').value = data['allergies'];
        }
        if (data['blood-type']) {
            document.getElementById('blood-type').value = data['blood-type'];
        }
        if (data['medications']) {
            document.getElementById('medications').value = data['medications'];
        }
        if (data['doctor-notes']) {
            document.getElementById('doctor-notes').value = data['doctor-notes'];
        }
        
        // تحديث العرض بعد تعبئة البيانات
        setTimeout(() => {
            updateDisplayFromForm();
        }, 100);
    }
}

// تحديث العرض من بيانات النموذج
function updateDisplayFromForm() {
    const name = document.getElementById('patient-name').value || 'Jody Fathy El-Atar';
    const age = document.getElementById('patient-age').value || '17 years old';
    const phone = document.getElementById('emergency-phone').value || '+20 123 456 7890';
    const secondaryPhone = document.getElementById('secondary-contact').value || '+20 234 567 8901';
    const allergies = document.getElementById('allergies').value || 'Penicillin (Anaphylaxis)';
    const bloodType = document.getElementById('blood-type').value || 'O+';
    
    // تحديث اسم المريض
    const nameDisplay = document.getElementById('display-name');
    if (nameDisplay) nameDisplay.textContent = name;
    
    // تحديث العمر
    const ageDisplay = document.getElementById('display-age');
    if (ageDisplay) {
        if (age.includes('years')) {
            ageDisplay.textContent = age;
        } else {
            ageDisplay.textContent = age + ' years old';
        }
    }
    
    // تحديث رقم الهاتف الرئيسي
    const phoneDisplay = document.getElementById('display-phone');
    if (phoneDisplay) {
        phoneDisplay.innerHTML = `<i class="fas fa-phone"></i> ${phone}`;
        phoneDisplay.href = `tel:${phone}`;
    }
    
    // تحديث رقم الهاتف الثانوي في قسم التعليمات
    const secondaryPhoneDisplay = document.getElementById('display-contact-2');
    if (secondaryPhoneDisplay) {
        secondaryPhoneDisplay.textContent = secondaryPhone;
    }
    
    // تحديث رقم الهاتف الرئيسي في قسم التعليمات
    const primaryPhoneDisplay = document.getElementById('display-contact-1');
    if (primaryPhoneDisplay) {
        primaryPhoneDisplay.textContent = phone;
    }
    
    // تحديث الحساسية
    const allergiesDisplay = document.getElementById('display-allergies');
    if (allergiesDisplay) allergiesDisplay.textContent = allergies;
    
    // تحديث فصيلة الدم
    const bloodTypeDisplay = document.getElementById('display-blood-type');
    if (bloodTypeDisplay) bloodTypeDisplay.textContent = bloodType;
    
    const bloodTypeMedical = document.getElementById('display-blood-type-medical');
    if (bloodTypeMedical) bloodTypeMedical.textContent = bloodType;
    
    // تحديث أرقام الهواتف في نافذة التنبيه
    const alertContact1 = document.getElementById('alert-contact-1');
    if (alertContact1) alertContact1.textContent = phone;
    
    const alertContact2 = document.getElementById('alert-contact-2');
    if (alertContact2) alertContact2.textContent = secondaryPhone;
    
    const alertName = document.getElementById('alert-patient-name');
    if (alertName) alertName.textContent = name;
}

// Initialize chronic diseases selection
function initializeChronicDiseases() {
    const container = document.getElementById('chronic-diseases-container');
    if (!container) return;

    container.innerHTML = '';

    Object.keys(chronicDiseases).forEach(diseaseId => {
        const disease = chronicDiseases[diseaseId];
        
        const diseaseCard = document.createElement('div');
        diseaseCard.className = 'disease-card';
        diseaseCard.dataset.diseaseId = diseaseId;
        
        diseaseCard.innerHTML = `
            <div class="disease-card-inner">
                <div class="disease-icon" style="background: ${disease.color}">
                    <i class="${disease.icon}"></i>
                </div>
                <div class="disease-info">
                    <h4>${disease.name}</h4>
                    <p>${disease.description}</p>
                </div>
                <div class="disease-checkbox">
                    <input type="checkbox" id="disease-${diseaseId}" 
                           name="chronic-disease" value="${diseaseId}">
                    <label for="disease-${diseaseId}"></label>
                </div>
            </div>
        `;

        container.appendChild(diseaseCard);

        const checkbox = diseaseCard.querySelector('input[type="checkbox"]');
        checkbox.addEventListener('change', function() {
            updateSelectedDiseases(diseaseId, this.checked);
        });
    });
}

// Update selected diseases
function updateSelectedDiseases(diseaseId, isSelected) {
    if (isSelected && !selectedDiseases.includes(diseaseId)) {
        selectedDiseases.push(diseaseId);
    } else if (!isSelected && selectedDiseases.includes(diseaseId)) {
        selectedDiseases = selectedDiseases.filter(id => id !== diseaseId);
    }

    updateDiseasesDisplay();
    updateMedicalHistoryDisplay();
    saveDiseasesToStorage();
}

// Update diseases display in emergency section
function updateDiseasesDisplay() {
    const displayElement = document.getElementById('display-condition');
    const noteElement = document.getElementById('display-condition-note');
    
    if (!displayElement || !noteElement) return;

    if (selectedDiseases.length === 0) {
        displayElement.textContent = "No chronic diseases registered";
        noteElement.textContent = "Please update medical information";
        return;
    }

    const diseaseNames = selectedDiseases.map(id => chronicDiseases[id].name);
    displayElement.textContent = diseaseNames.join(', ');
    
    if (selectedDiseases.length > 0) {
        const primaryDisease = chronicDiseases[selectedDiseases[0]];
        noteElement.textContent = primaryDisease.description;
        
        const conditionTag = document.querySelector('.condition-tag');
        if (conditionTag) {
            conditionTag.style.background = primaryDisease.color;
        }
    }
}

// Update medical history display
function updateMedicalHistoryDisplay() {
    const container = document.getElementById('chronic-conditions-display');
    if (!container) return;

    if (selectedDiseases.length === 0) {
        container.innerHTML = '<p>No chronic conditions registered</p>';
        return;
    }

    let html = '';
    selectedDiseases.forEach(diseaseId => {
        const disease = chronicDiseases[diseaseId];
        html += `
            <h5>${disease.name}</h5>
            <div class="medical-meta">
                <span><i class="far fa-calendar"></i> Diagnosed: 2020</span>
                <span><i class="fas fa-heartbeat"></i> Requires regular monitoring</span>
            </div>
            <ul class="medical-list">
                <li>Regular follow-up required</li>
                <li>Medication adherence crucial</li>
                <li>Emergency plan in place</li>
            </ul>
        `;
    });

    container.innerHTML = html;
}

// Setup emergency button functionality
function setupEmergencyButton() {
    const emergencyBtn = document.getElementById('emergency-btn');
    if (!emergencyBtn) return;

    emergencyBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        if (selectedDiseases.length === 0) {
            alert('Please select at least one chronic disease by editing your information');
            return;
        }

        // تحديث بيانات التنبيه قبل العرض
        updateAlertModalData();
        
        // Show emergency alert modal
        const alertModal = document.getElementById('alert-modal');
        if (alertModal) {
            alertModal.style.display = 'block';
        }

        // After 2 seconds, navigate to instructions
        setTimeout(() => {
            // Navigate to instructions section
            const instructionsBtn = document.querySelector('[data-section="instructions"]');
            if (instructionsBtn) {
                instructionsBtn.click();
                
                // Load instructions for the first selected disease
                loadDiseaseInstructions(selectedDiseases[0]);
                
                // Show disease alert
                showDiseaseAlert(chronicDiseases[selectedDiseases[0]]);
            }
        }, 2000);
    });
}

// تحديث بيانات نافذة التنبيه
function updateAlertModalData() {
    const name = document.getElementById('patient-name').value || 'Jody Fathy El-Atar';
    const phone = document.getElementById('emergency-phone').value || '+20 123 456 7890';
    const secondaryPhone = document.getElementById('secondary-contact').value || '+20 234 567 8901';
    
    // تحديث الوقت الحالي
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
    });
    document.getElementById('current-time').textContent = timeString;
    
    // تحديث أرقام الهواتف والاسم
    document.getElementById('alert-contact-1').textContent = phone;
    document.getElementById('alert-contact-2').textContent = secondaryPhone;
    document.getElementById('alert-patient-name').textContent = name;
}

// Load disease instructions
function loadDiseaseInstructions(diseaseId) {
    const container = document.getElementById('instructions-container');
    if (!container) return;

    const disease = chronicDiseases[diseaseId];
    if (!disease) return;

    let html = `
        <div class="disease-instruction-section">
            <div class="disease-header">
                <div class="disease-icon-large" style="background: ${disease.color}">
                    <i class="${disease.icon}"></i>
                </div>
                <h3>Emergency Instructions: ${disease.name}</h3>
            </div>
            
            <div class="disease-description">
                <p><strong>Patient has ${disease.name.toLowerCase()}.</strong> 
                ${getDiseaseSpecificDescription(diseaseId)}</p>
            </div>
            
            <div class="alert-card">
                <div class="alert-header">
                    <i class="fas fa-exclamation-triangle"></i>
                    <h3>Critical Information</h3>
                </div>
                <p>${getCriticalInformation(diseaseId)}</p>
            </div>
            
            <div class="scenarios-grid">
    `;

    // Add scenario cards based on disease type
    if (diseaseId === 'epilepsy') {
        html += `
            <div class="scenario-card">
                <div class="scenario-title green">
                    <i class="fas fa-check-circle"></i>
                    <h4>During a Seizure</h4>
                </div>
                <div class="scenario-content">
                    <div class="steps">
                        ${disease.instructions.seizure.during.map((step, index) => `
                            <div class="step">
                                <div class="step-num">${index + 1}</div>
                                <div class="step-text">${step}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
            
            <div class="scenario-card">
                <div class="scenario-title red">
                    <i class="fas fa-exclamation-circle"></i>
                    <h4>When to Call Emergency</h4>
                </div>
                <div class="scenario-content">
                    <div class="steps danger">
                        ${disease.instructions.emergency.do.map((step, index) => `
                            <div class="step">
                                <div class="step-num">${index + 1}</div>
                                <div class="step-text"><strong>${step}</strong></div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    } else {
        html += `
            <div class="scenario-card">
                <div class="scenario-title green">
                    <i class="fas fa-check-circle"></i>
                    <h4>If Patient is CONSCIOUS</h4>
                </div>
                <div class="scenario-content">
                    ${Object.keys(disease.instructions.conscious).map((condition, idx) => `
                        <div class="scenario-section">
                            <h5><i class="fas fa-${condition === 'low' ? 'tint' : 'heartbeat'} ${condition}-icon"></i> 
                            ${getConditionTitle(diseaseId, condition)}</h5>
                            <div class="steps">
                                ${disease.instructions.conscious[condition].map((step, index) => `
                                    <div class="step">
                                        <div class="step-num">${index + 1}</div>
                                        <div class="step-text">${step}</div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="scenario-card">
                <div class="scenario-title red">
                    <i class="fas fa-exclamation-circle"></i>
                    <h4>If Patient is UNCONSCIOUS</h4>
                </div>
                <div class="scenario-content">
                    <div class="scenario-section">
                        <h5><i class="fas fa-check green-icon"></i> DO IMMEDIATELY</h5>
                        <div class="steps">
                            ${disease.instructions.unconscious.do.map((step, index) => `
                                <div class="step">
                                    <div class="step-num">${index + 1}</div>
                                    <div class="step-text"><strong>${step}</strong></div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="scenario-section">
                        <h5><i class="fas fa-times red-icon"></i> DO NOT DO</h5>
                        <div class="steps danger">
                            ${disease.instructions.unconscious.dont.map((step, index) => `
                                <div class="step">
                                    <div class="step-num">!</div>
                                    <div class="step-text"><strong>${step}</strong></div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    html += `
            </div>
        </div>
    `;

    container.innerHTML = html;
}

// Helper functions for disease-specific content
function getDiseaseSpecificDescription(diseaseId) {
    const descriptions = {
        'diabetes': 'Rapid blood sugar assessment is crucial in any emergency situation.',
        'hypertension': 'Blood pressure monitoring and stroke prevention are critical.',
        'asthma': 'Quick access to inhaler and monitoring breathing difficulty is essential.',
        'heart': 'Immediate cardiac assessment and monitoring for heart attack symptoms.',
        'epilepsy': 'Proper seizure management and timing are crucial for patient safety.'
    };
    return descriptions[diseaseId] || 'Immediate medical attention may be required.';
}

function getCriticalInformation(diseaseId) {
    const info = {
        'diabetes': 'This patient is insulin-dependent. Always check blood sugar levels.',
        'hypertension': 'Patient has chronic high blood pressure. Monitor for stroke symptoms.',
        'asthma': 'Patient has allergic asthma. Allergen avoidance is important.',
        'heart': 'Patient has cardiovascular disease. Monitor for chest pain or discomfort.',
        'epilepsy': 'Patient has seizure disorder. Time seizure duration carefully.'
    };
    return info[diseaseId] || 'Follow emergency protocols carefully.';
}

function getConditionTitle(diseaseId, condition) {
    if (diseaseId === 'diabetes') {
        return condition === 'low' ? 'Blood Sugar is LOW (Hypoglycemia)' : 'Blood Sugar is HIGH (Hyperglycemia)';
    }
    return condition.charAt(0).toUpperCase() + condition.slice(1);
}

// Show disease alert
function showDiseaseAlert(disease) {
    // Remove any existing alert
    const existingAlert = document.querySelector('.disease-alert');
    if (existingAlert) {
        existingAlert.remove();
    }

    const alertDiv = document.createElement('div');
    alertDiv.className = 'disease-alert';
    alertDiv.style.background = disease.color;
    
    alertDiv.innerHTML = `
        <i class="${disease.icon} fa-2x"></i>
        <div>
            <h4 style="margin: 0 0 5px 0;">Emergency Instructions</h4>
            <p style="margin: 0;">Now showing instructions for ${disease.name}</p>
        </div>
        <button onclick="this.parentElement.remove()" 
                style="background: none; border: none; color: white; cursor: pointer; margin-left: 10px;">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        if (alertDiv.parentElement) {
            alertDiv.remove();
        }
    }, 5000);
}

// Save diseases to localStorage
function saveDiseasesToStorage() {
    localStorage.setItem('selectedChronicDiseases', JSON.stringify(selectedDiseases));
}

// Load saved data
function loadSavedData() {
    // Load diseases
    const savedDiseases = localStorage.getItem('selectedChronicDiseases');
    if (savedDiseases) {
        selectedDiseases = JSON.parse(savedDiseases);
        
        selectedDiseases.forEach(diseaseId => {
            const checkbox = document.getElementById(`disease-${diseaseId}`);
            if (checkbox) {
                checkbox.checked = true;
            }
        });
        
        updateDiseasesDisplay();
        updateMedicalHistoryDisplay();
    }
    
    // No longer loading form data from localStorage here - it's done in initializeFormData
}

// Setup event listeners
function setupEventListeners() {
    // Edit info button
    const editBtn = document.getElementById('edit-info-btn');
    if (editBtn) {
        editBtn.addEventListener('click', function() {
            document.getElementById('edit-modal').style.display = 'block';
        });
    }

    // Save changes button
    const saveBtn = document.getElementById('save-changes');
    if (saveBtn) {
        saveBtn.addEventListener('click', function() {
            saveEmergencyData();
            document.getElementById('edit-modal').style.display = 'none';
        });
    }

    // Modal close buttons
    document.querySelectorAll('.modal-close, .modal-close-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.modal').forEach(modal => {
                modal.style.display = 'none';
            });
        });
    });

    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });
}

// Save emergency data
function saveEmergencyData() {
    const formData = {
        'patient-name': document.getElementById('patient-name').value,
        'patient-age': document.getElementById('patient-age').value,
        'emergency-phone': document.getElementById('emergency-phone').value,
        'secondary-contact': document.getElementById('secondary-contact').value,
        'allergies': document.getElementById('allergies').value,
        'blood-type': document.getElementById('blood-type').value,
        'medications': document.getElementById('medications').value,
        'doctor-notes': document.getElementById('doctor-notes').value
    };

    // Update display
    updateDisplayFromForm();

    // Save to localStorage
    localStorage.setItem('emergencyData', JSON.stringify(formData));
    saveDiseasesToStorage();
    
    // إظهار رسالة تأكيد
    showSaveConfirmation();
}

// إظهار رسالة تأكيد الحفظ
function showSaveConfirmation() {
    const confirmation = document.createElement('div');
    confirmation.className = 'save-confirmation';
    confirmation.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>Changes saved successfully!</span>
    `;
    
    confirmation.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 10px;
        animation: slideIn 0.5s ease;
    `;
    
    document.body.appendChild(confirmation);
    
    setTimeout(() => {
        if (confirmation.parentElement) {
            confirmation.remove();
        }
    }, 3000);
}

// Setup dashboard navigation
function setupDashboardNavigation() {
    const navButtons = document.querySelectorAll('.dashboard-nav-btn');
    const sections = document.querySelectorAll('.dashboard-section-content');

    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetSection = this.dataset.section;
            
            // Update active button
            navButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Show target section
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === `${targetSection}-section`) {
                    section.classList.add('active');
                    
                    // Load instructions if needed
                    if (targetSection === 'instructions' && selectedDiseases.length > 0) {
                        loadDiseaseInstructions(selectedDiseases[0]);
                    }
                }
            });
        });
    });
}

// Setup modal functionality
function setupModalFunctionality() {
    const modal = document.getElementById('edit-modal');
    const editBtn = document.getElementById('edit-info-btn');

    if (editBtn && modal) {
        editBtn.addEventListener('click', () => {
            modal.style.display = 'block';
        });
    }

    // Close modals
    document.querySelectorAll('.modal-close, .modal-close-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
        });
    });

    // Close on outside click
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });
}

// إضافة أنماط CSS ديناميكية للإشعارات
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .save-confirmation {
        position: fixed;
        top: 100px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 10px;
        animation: slideIn 0.5s ease;
    }
    
    .disease-alert {
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 10px;
        animation: slideIn 0.5s ease;
    }
`;
document.head.appendChild(style);