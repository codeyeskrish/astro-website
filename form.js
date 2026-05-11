/* ==========================================================================
   FORM.JS - Contact Form Handling & Validation
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function() {
    initContactForm();
});

/* ========================================================================== */
/* CONTACT FORM INITIALIZATION & HANDLING */
/* ========================================================================== */

function initContactForm() {
    const form = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(form);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            service: formData.get('service'),
            message: formData.get('message')
        };
        
        // Validate form
        const validation = validateForm(data);
        if (!validation.valid) {
            showFormMessage(validation.message, 'error', formMessage);
            return;
        }
        
        // Disable submit button
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        
        // Send form data
        submitForm(data)
            .then(response => {
                if (response.success) {
                    showFormMessage('Message sent successfully! We will get back to you soon.', 'success', formMessage);
                    form.reset();
                } else {
                    showFormMessage(response.message || 'Error sending message. Please try again.', 'error', formMessage);
                }
            })
            .catch(error => {
                console.error('Form submission error:', error);
                showFormMessage('Error sending message. Please try again or contact us directly.', 'error', formMessage);
            })
            .finally(() => {
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            });
    });
}

/* ========================================================================== */
/* FORM VALIDATION */
/* ========================================================================== */

function validateForm(data) {
    // Name validation
    if (!data.name || data.name.trim().length < 2) {
        return { valid: false, message: 'Please enter a valid name (at least 2 characters).' };
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
        return { valid: false, message: 'Please enter a valid email address.' };
    }
    
    // Phone validation (basic)
    const phoneRegex = /^[0-9\s\-\+\(\)]{10,}$/;
    if (!data.phone || !phoneRegex.test(data.phone.replace(/\s/g, ''))) {
        return { valid: false, message: 'Please enter a valid phone number.' };
    }
    
    // Service selection validation
    if (!data.service) {
        return { valid: false, message: 'Please select a service.' };
    }
    
    // Message validation
    if (!data.message || data.message.trim().length < 10) {
        return { valid: false, message: 'Please enter a message (at least 10 characters).' };
    }
    
    return { valid: true };
}

/* ========================================================================== */
/* SUBMIT FORM */
/* ========================================================================== */

function submitForm(data) {
    // NOTE: This is a placeholder implementation
    // In production, replace this with actual backend endpoint
    
    return new Promise((resolve, reject) => {
        // Simulate API delay
        setTimeout(() => {
            // For now, we'll log the data and simulate success
            console.log('Form data to be sent:', data);
            
            // Example: Send to backend
            // return fetch('/api/contact', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json',
            //     },
            //     body: JSON.stringify(data)
            // })
            // .then(response => response.json())
            // .catch(error => reject(error));
            
            // For now, simulate successful submission
            resolve({ success: true, message: 'Message received' });
            
            // Uncomment to simulate error:
            // resolve({ success: false, message: 'Error from server' });
        }, 1000);
    });
}

/* ========================================================================== */
/* DISPLAY FORM MESSAGE */
/* ========================================================================== */

function showFormMessage(message, type, element) {
    if (!element) return;
    
    element.textContent = message;
    element.className = `form-message ${type}`;
    element.style.display = 'block';
    
    // Auto-hide success message after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            element.style.display = 'none';
        }, 5000);
    }
    
    // Scroll to message
    element.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* ========================================================================== */
/* FORM INPUT HELPERS */
/* ========================================================================== */

/**
 * Format phone number as user types
 */
function formatPhoneNumber(phone) {
    const numbers = phone.replace(/\D/g, '');
    if (numbers.length <= 3) return numbers;
    if (numbers.length <= 6) return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
    return `${numbers.slice(0, 3)}-${numbers.slice(3, 6)}-${numbers.slice(6, 10)}`;
}

/**
 * Sanitize input to prevent XSS
 */
function sanitizeInput(input) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return input.replace(/[&<>"']/g, m => map[m]);
}
