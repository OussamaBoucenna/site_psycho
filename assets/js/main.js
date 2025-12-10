/**
 * Centre Imane Belmadani - Main JavaScript
 * Handles all interactive features and form validations
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // NAVIGATION
    // ============================================
    
    // Mobile Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = navMenu.classList.contains('active') 
                ? 'rotate(45deg) translateY(10px)' 
                : 'none';
            spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
            spans[2].style.transform = navMenu.classList.contains('active') 
                ? 'rotate(-45deg) translateY(-10px)' 
                : 'none';
        });
    }
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navMenu.classList.remove('active');
                const spans = hamburger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    });
    
    // Sticky Navigation
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    
    // ============================================
    // SCROLL TO TOP BUTTON
    // ============================================
    
    const scrollTopBtn = document.getElementById('scrollTop');
    
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });
        
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    
    // ============================================
    // SMOOTH SCROLLING FOR ANCHOR LINKS
    // ============================================
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    
    // ============================================
    // FAQ ACCORDION
    // ============================================
    
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items
            faqItems.forEach(faq => faq.classList.remove('active'));
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
    
    
    // ============================================
    // FORMATIONS TABS
    // ============================================
    
    const tabBtns = document.querySelectorAll('.tab-btn');
    const formationsContents = document.querySelectorAll('.formations-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabBtns.forEach(b => b.classList.remove('active'));
            formationsContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            btn.classList.add('active');
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
    
    
    // ============================================
    // APPOINTMENT FORM
    // ============================================
    
    const appointmentForm = document.getElementById('appointmentForm');
    
    if (appointmentForm) {
        // Set minimum date to today
        const dateInput = document.getElementById('date-rdv');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.setAttribute('min', today);
        }
        
        appointmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(appointmentForm);
            const data = Object.fromEntries(formData);
            
            // Validate
            if (!validateAppointmentForm(data)) {
                return;
            }
            
            // Simulate form submission
            const messageDiv = document.getElementById('formMessage');
            messageDiv.className = 'form-message success';
            messageDiv.textContent = 'Votre demande de rendez-vous a été envoyée avec succès ! Nous vous contacterons dans les 24h pour confirmer.';
            
            // Reset form
            appointmentForm.reset();
            
            // Scroll to message
            messageDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            
            // Hide message after 5 seconds
            setTimeout(() => {
                messageDiv.style.display = 'none';
            }, 5000);
        });
    }
    
    function validateAppointmentForm(data) {
        const messageDiv = document.getElementById('formMessage');
        
        if (!data.nom || !data.prenom || !data.email || !data.telephone) {
            messageDiv.className = 'form-message error';
            messageDiv.textContent = 'Veuillez remplir tous les champs obligatoires.';
            return false;
        }
        
        if (!validateEmail(data.email)) {
            messageDiv.className = 'form-message error';
            messageDiv.textContent = 'Veuillez entrer une adresse email valide.';
            return false;
        }
        
        if (!data['type-consultation'] || !data['mode-consultation']) {
            messageDiv.className = 'form-message error';
            messageDiv.textContent = 'Veuillez sélectionner le type et le mode de consultation.';
            return false;
        }
        
        if (!data['date-rdv'] || !data['heure-rdv']) {
            messageDiv.className = 'form-message error';
            messageDiv.textContent = 'Veuillez sélectionner une date et une heure.';
            return false;
        }
        
        return true;
    }
    
    
    // ============================================
    // CONTACT FORM
    // ============================================
    
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // Validate
            if (!validateContactForm(data)) {
                return;
            }
            
            // Simulate form submission
            const messageDiv = document.getElementById('contactFormMessage');
            messageDiv.className = 'form-message success';
            messageDiv.textContent = 'Votre message a été envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.';
            
            // Reset form
            contactForm.reset();
            
            // Scroll to message
            messageDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            
            // Hide message after 5 seconds
            setTimeout(() => {
                messageDiv.style.display = 'none';
            }, 5000);
        });
    }
    
    function validateContactForm(data) {
        const messageDiv = document.getElementById('contactFormMessage');
        
        if (!data.nom || !data.prenom || !data.email || !data.message) {
            messageDiv.className = 'form-message error';
            messageDiv.textContent = 'Veuillez remplir tous les champs obligatoires.';
            return false;
        }
        
        if (!validateEmail(data.email)) {
            messageDiv.className = 'form-message error';
            messageDiv.textContent = 'Veuillez entrer une adresse email valide.';
            return false;
        }
        
        if (!data.sujet) {
            messageDiv.className = 'form-message error';
            messageDiv.textContent = 'Veuillez sélectionner un sujet.';
            return false;
        }
        
        return true;
    }
    
    
    // ============================================
    // REGISTRATION MODAL (FORMATIONS)
    // ============================================
    
    const registrationModal = document.getElementById('registrationModal');
    const registrationForm = document.getElementById('registrationForm');
    
    // Functions exposed globally for onclick handlers
    window.openRegistrationModal = function(formationName) {
        if (registrationModal) {
            document.getElementById('formation-name').value = formationName;
            registrationModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    };
    
    window.closeRegistrationModal = function() {
        if (registrationModal) {
            registrationModal.classList.remove('active');
            document.body.style.overflow = 'auto';
            if (registrationForm) {
                registrationForm.reset();
            }
        }
    };
    
    // Close modal when clicking outside
    if (registrationModal) {
        registrationModal.addEventListener('click', function(e) {
            if (e.target === registrationModal) {
                window.closeRegistrationModal();
            }
        });
    }
    
    // Registration Form Submission
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(registrationForm);
            const data = Object.fromEntries(formData);
            
            // Validate
            if (!validateRegistrationForm(data)) {
                return;
            }
            
            // Simulate form submission
            const messageDiv = document.getElementById('regFormMessage');
            messageDiv.className = 'form-message success';
            messageDiv.textContent = 'Votre inscription a été enregistrée avec succès ! Nous vous contacterons pour confirmer votre participation.';
            
            // Reset form after delay
            setTimeout(() => {
                registrationForm.reset();
                messageDiv.style.display = 'none';
                window.closeRegistrationModal();
            }, 3000);
        });
    }
    
    function validateRegistrationForm(data) {
        const messageDiv = document.getElementById('regFormMessage');
        
        if (!data.nom || !data.email || !data.telephone) {
            messageDiv.className = 'form-message error';
            messageDiv.textContent = 'Veuillez remplir tous les champs obligatoires.';
            return false;
        }
        
        if (!validateEmail(data.email)) {
            messageDiv.className = 'form-message error';
            messageDiv.textContent = 'Veuillez entrer une adresse email valide.';
            return false;
        }
        
        if (!data.profession || !data.paiement) {
            messageDiv.className = 'form-message error';
            messageDiv.textContent = 'Veuillez remplir tous les champs obligatoires.';
            return false;
        }
        
        return true;
    }
    
    
    // ============================================
    // UTILITY FUNCTIONS
    // ============================================
    
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    
    // ============================================
    // ANIMATIONS ON SCROLL
    // ============================================
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-visible');
            }
        });
    }, observerOptions);
    
    // Observe elements with fade-in class
    const fadeElements = document.querySelectorAll('.service-card, .advantage-item, .testimonial-card, .method-card, .value-card, .formation-card');
    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Add CSS for fade-in animation
    const style = document.createElement('style');
    style.textContent = `
        .fade-in-visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
    
    
    // ============================================
    // COUNTER ANIMATION (for stats)
    // ============================================
    
    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target + '+';
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + '+';
            }
        }, 16);
    }
    
    // Animate stats when they come into view
    const statNumbers = document.querySelectorAll('.stat-number');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                const target = parseInt(entry.target.textContent);
                animateCounter(entry.target, target);
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => {
        statsObserver.observe(stat);
    });
    
    
    // ============================================
    // LAZY LOADING IMAGES
    // ============================================
    
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
    
    
    // ============================================
    // FORM INPUT ENHANCEMENTS
    // ============================================
    
    // Add floating label effect
    const formInputs = document.querySelectorAll('.form-group input, .form-group textarea, .form-group select');
    
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
        
        // Check on load if input has value
        if (input.value) {
            input.parentElement.classList.add('focused');
        }
    });
    
    
    // ============================================
    // LOADING STATE FOR BUTTONS
    // ============================================
    
    const submitButtons = document.querySelectorAll('button[type="submit"]');
    
    submitButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (!this.classList.contains('loading')) {
                const originalText = this.innerHTML;
                this.classList.add('loading');
                this.disabled = true;
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
                
                // Reset after form validation
                setTimeout(() => {
                    this.classList.remove('loading');
                    this.disabled = false;
                    this.innerHTML = originalText;
                }, 3000);
            }
        });
    });
    
    
    // ============================================
    // CONSOLE MESSAGE
    // ============================================
    
    console.log('%cCentre Imane Belmadani', 'color: #C2185B; font-size: 24px; font-weight: bold;');
    console.log('%cWebsite by Professional Web Development Team', 'color: #2C3E50; font-size: 12px;');
    console.log('%c💖 Votre bien-être mental est notre priorité', 'color: #C2185B; font-size: 14px;');
    
});


// ============================================
// SERVICE WORKER (Optional - for PWA)
// ============================================

if ('serviceWorker' in navigator) {
    // Uncomment to enable service worker
    // navigator.serviceWorker.register('/sw.js')
    //     .then(reg => console.log('Service Worker registered', reg))
    //     .catch(err => console.log('Service Worker not registered', err));
}


// ============================================
// GOOGLE ANALYTICS (Add your tracking ID)
// ============================================

// Uncomment and add your Google Analytics ID
/*
(function() {
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=YOUR-GA-ID';
    document.head.appendChild(script);
    
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'YOUR-GA-ID');
})();
*/
