// Doctors Registration Page - JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize form functionality
    initForm();
    
    // Set up package selection
    setupPackageSelection();
    
    // Set up payment method selection
    setupPaymentSelection();
    
    // Handle form submission
    setupFormSubmission();
    
    // Set up modal functionality
    setupModal();
});

function initForm() {
    console.log('Doctors registration form initialized');
    
    // Add input validation
    const inputs = document.querySelectorAll('.form-input');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateInput(this);
        });
        
        input.addEventListener('input', function() {
            clearValidation(this);
        });
    });
}

function validateInput(input) {
    const value = input.value.trim();
    
    if (input.required && !value) {
        showInputError(input, 'This field is required');
        return false;
    }
    
    if (input.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showInputError(input, 'Please enter a valid email address');
            return false;
        }
    }
    
    if (input.type === 'tel' && value) {
        const phoneRegex = /^[0-9\-\+\s\(\)]{10,}$/;
        if (!phoneRegex.test(value)) {
            showInputError(input, 'Please enter a valid phone number');
            return false;
        }
    }
    
    clearValidation(input);
    return true;
}

function showInputError(input, message) {
    const formGroup = input.closest('.form-group');
    
    // Remove existing error
    const existingError = formGroup.querySelector('.error-message');
    if (existingError) existingError.remove();
    
    // Add error styling to input
    input.classList.add('error');
    
    // Create error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.color = '#e74c3c';
    errorDiv.style.fontSize = '0.9rem';
    errorDiv.style.marginTop = '5px';
    
    formGroup.appendChild(errorDiv);
}

function clearValidation(input) {
    input.classList.remove('error');
    const formGroup = input.closest('.form-group');
    const errorMessage = formGroup.querySelector('.error-message');
    if (errorMessage) errorMessage.remove();
}

function setupPackageSelection() {
    const packageChoices = document.querySelectorAll('.package-choice');
    const monthlyPackage = document.getElementById('monthlyPackage');
    const yearlyPackage = document.getElementById('yearlyPackage');
    
    packageChoices.forEach(choice => {
        choice.addEventListener('click', function(e) {
            if (e.target.classList.contains('choice-btn')) return;
            
            packageChoices.forEach(c => c.classList.remove('selected'));
            this.classList.add('selected');
        });
    });
    
    // Handle choice button clicks
    const choiceButtons = document.querySelectorAll('.choice-btn');
    choiceButtons.forEach(button => {
        button.addEventListener('click', function() {
            const packageType = this.getAttribute('data-package');
            
            packageChoices.forEach(c => c.classList.remove('selected'));
            
            if (packageType === 'monthly') {
                monthlyPackage.classList.add('selected');
            } else {
                yearlyPackage.classList.add('selected');
            }
        });
    });
}

function setupPaymentSelection() {
    const paymentOptions = document.querySelectorAll('.payment-option');
    
    paymentOptions.forEach(option => {
        option.addEventListener('click', function() {
            paymentOptions.forEach(o => o.classList.remove('selected'));
            this.classList.add('selected');
        });
    });
}

function setupFormSubmission() {
    const form = document.getElementById('doctorForm');
    const submitBtn = document.getElementById('doctorSubmitBtn');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate all required fields
        const requiredInputs = form.querySelectorAll('.form-input[required]');
        let isValid = true;
        
        requiredInputs.forEach(input => {
            if (!validateInput(input)) {
                isValid = false;
            }
        });
        
        if (!isValid) {
            showAlert('Please fill in all required fields correctly.', 'error');
            return;
        }
        
        // Get selected package
        const selectedPackage = document.querySelector('.package-choice.selected');
        if (!selectedPackage) {
            showAlert('Please select a subscription package.', 'error');
            return;
        }
        
        // Get selected payment method
        const selectedPayment = document.querySelector('.payment-option.selected');
        if (!selectedPayment) {
            showAlert('Please select a payment method.', 'error');
            return;
        }
        
        // Show loading state
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            // In a real application, you would send data to server here
            const formData = collectFormData();
            console.log('Form data to submit:', formData);
            
            // Show success modal
            showPurchaseModal(formData);
            
            // Reset form state
            submitBtn.innerHTML = '<i class="fas fa-user-md"></i> Join Sand Medical';
            submitBtn.disabled = false;
        }, 1500);
    });
}

function collectFormData() {
    return {
        name: document.getElementById('doctorName').value,
        specialty: document.getElementById('specialty').value,
        clinicName: document.getElementById('clinicName').value,
        licenseNumber: document.getElementById('licenseNumber').value,
        clinicAddress: document.getElementById('clinicAddress').value,
        city: document.getElementById('city').value,
        phone: document.getElementById('phone').value,
        clinicPhone: document.getElementById('clinicPhone').value,
        email: document.getElementById('email').value,
        package: document.querySelector('.package-choice.selected h4').textContent,
        paymentMethod: document.querySelector('.payment-option.selected span').textContent,
        timestamp: new Date().toISOString()
    };
}

function showAlert(message, type = 'info') {
    // Remove existing alerts
    const existingAlert = document.querySelector('.alert-message');
    if (existingAlert) existingAlert.remove();
    
    // Create alert element
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert-message alert-${type}`;
    alertDiv.textContent = message;
    
    // Style based on type
    const colors = {
        success: '#2ecc71',
        error: '#e74c3c',
        warning: '#f39c12',
        info: '#3498db'
    };
    
    alertDiv.style.backgroundColor = `${colors[type]}15`;
    alertDiv.style.color = colors[type];
    alertDiv.style.padding = '15px 20px';
    alertDiv.style.borderRadius = '8px';
    alertDiv.style.margin = '20px 0';
    alertDiv.style.borderLeft = `4px solid ${colors[type]}`;
    alertDiv.style.fontWeight = '500';
    
    // Insert after packages-choice or at beginning of form
    const packagesChoice = document.querySelector('.packages-choice');
    if (packagesChoice) {
        packagesChoice.parentNode.insertBefore(alertDiv, packagesChoice);
    } else {
        const form = document.getElementById('doctorForm');
        form.insertBefore(alertDiv, form.firstChild);
    }
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.style.opacity = '0';
            alertDiv.style.transition = 'opacity 0.5s ease';
            setTimeout(() => {
                if (alertDiv.parentNode) {
                    alertDiv.parentNode.removeChild(alertDiv);
                }
            }, 500);
        }
    }, 5000);
}

function setupModal() {
    const modal = document.getElementById('purchaseModal');
    const closeBtn = document.querySelector('.modal-close');
    const cancelBtn = document.getElementById('cancelPurchase');
    const confirmBtn = document.getElementById('confirmPurchase');
    
    // Close modal functions
    function closeModal() {
        modal.style.display = 'none';
    }
    
    // Close button
    closeBtn.addEventListener('click', closeModal);
    
    // Cancel button
    cancelBtn.addEventListener('click', closeModal);
    
    // Confirm purchase button
    confirmBtn.addEventListener('click', function() {
        // In a real application, this would process the payment
        showAlert('Your registration has been submitted successfully! Our team will contact you soon.', 'success');
        closeModal();
        
        // Reset form
        document.getElementById('doctorForm').reset();
        document.querySelectorAll('.package-choice').forEach(c => c.classList.remove('selected'));
        document.getElementById('yearlyPackage').classList.add('selected');
        document.querySelectorAll('.payment-option').forEach(o => o.classList.remove('selected'));
        document.getElementById('visaPayment').classList.add('selected');
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
}

function showPurchaseModal(formData) {
    const modal = document.getElementById('purchaseModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    // Set modal content
    modalTitle.textContent = 'Confirm Your Registration';
    
    const packagePrice = formData.package.includes('Monthly') ? '200 EGP/Month' : '2,000 EGP/Year';
    
    modalBody.innerHTML = `
        <div style="text-align: left; margin-bottom: 20px;">
            <p><strong>Registration Summary:</strong></p>
            <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin: 15px 0;">
                <p><strong>Name:</strong> ${formData.name}</p>
                <p><strong>Specialty:</strong> ${formData.specialty}</p>
                <p><strong>Clinic:</strong> ${formData.clinicName}</p>
                <p><strong>Package:</strong> ${formData.package}</p>
                <p><strong>Price:</strong> ${packagePrice}</p>
                <p><strong>Payment Method:</strong> ${formData.paymentMethod}</p>
            </div>
            <p style="color: #666; font-size: 0.95rem;">
                By confirming, you agree to our terms and conditions. Your payment will be processed according to your selected method.
            </p>
        </div>
    `;
    
    // Show modal
    modal.style.display = 'flex';
}