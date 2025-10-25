// Configuration Template
// Copy this file to config.js and fill in your actual values
// This file should NOT be committed to version control

const CONFIG = {
    // Contact Information
    contact: {
        email: 'your-email@example.com',
        phone: 'your-phone-number',
        location: 'Your City, Country'
    },
    
    // EmailJS Configuration (for contact form)
    emailjs: {
        publicKey: 'your_emailjs_public_key',
        serviceId: 'your_emailjs_service_id',
        templateId: 'your_emailjs_template_id'
    },
    
    // Site Configuration
    site: {
        url: 'https://your-domain.com',
        title: 'Your Name - Portfolio'
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
} else {
    window.CONFIG = CONFIG;
}
