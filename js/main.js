// Main JavaScript functionality
class PersonalWebsite {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupContactForm();
        this.setupTypingEffect();
        this.setupMobileMenu();
        this.setupThemeToggle();
        this.setupSkillsInteraction();
        this.setupProjectsInteraction();
        this.setupProjectsCarousel();
        this.setupPerformanceOptimizations();
    }
    
    setupContactForm() {
        // Handle contact links
        const contactLinks = document.querySelectorAll('.contact-link');
        contactLinks.forEach(link => {
            link.addEventListener('click', this.handleContactClick.bind(this));
        });
        
        // Handle form submission
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', this.handleFormSubmit.bind(this));
        }
    }
    
    handleContactClick(e) {
        const link = e.currentTarget;
        const href = link.getAttribute('href');
        
        // Add click animation
        link.style.transform = 'scale(0.95)';
        setTimeout(() => {
            link.style.transform = '';
        }, 150);
        
        // Track contact interactions
        this.trackEvent('contact_click', {
            method: href.includes('mailto') ? 'email' : 
                   href.includes('tel') ? 'phone' : 'social'
        });
    }
    
    async handleFormSubmit(e) {
        e.preventDefault();
        
        const form = e.target;
        const submitBtn = form.querySelector('.submit-btn');
        const submitSpan = submitBtn.querySelector('span');
        const originalText = submitSpan.textContent;
        
        // Prevent multiple submissions
        if (submitBtn.disabled) return;
        
        // Show loading state
        submitBtn.disabled = true;
        submitSpan.textContent = 'Sending...';
        submitBtn.style.opacity = '0.7';
        
        try {
            // Get form data
            const formData = new FormData(form);
            const templateParams = {
                from_name: formData.get('name'),
                from_email: formData.get('email'),
                company: formData.get('company') || 'Not specified',
                subject: formData.get('subject'),
                message: formData.get('message'),
                to_email: 'padmavathy.jay333@gmail.com'
            };
            
            // Send email using Web3Forms
            const response = await this.sendEmail(templateParams);
            
            // Show success message
            this.showFormMessage('Message sent successfully! Thank you for reaching out.', 'success');
            form.reset();
            
            // Track successful submission
            this.trackEvent('form_submit', { status: 'success' });
            
            // Keep button disabled for 3 seconds to prevent double submission
            setTimeout(() => {
                submitBtn.disabled = false;
                submitSpan.textContent = originalText;
                submitBtn.style.opacity = '1';
            }, 3000);
            
        } catch (error) {
            console.error('Error sending email:', error);
            this.showFormMessage('Failed to send message. Please try again or contact directly via email.', 'error');
            
            // Track failed submission
            this.trackEvent('form_submit', { status: 'error', error: error.message });
            
            // Reset button state on error
            submitBtn.disabled = false;
            submitSpan.textContent = originalText;
            submitBtn.style.opacity = '1';
        }
    }
    
    sendEmail(templateParams) {
        // Send email using Web3Forms API
        const formData = new FormData();
        formData.append('access_key', '203baa2f-5eeb-4b13-bcfc-6487abf9216e');
        formData.append('name', templateParams.from_name);
        formData.append('email', templateParams.from_email);
        formData.append('company', templateParams.company);
        formData.append('subject', templateParams.subject);
        formData.append('message', templateParams.message);
        formData.append('from_name', 'Portfolio Contact Form');

        return fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                return { status: 'success' };
            } else {
                throw new Error(data.message || 'Failed to send email');
            }
        });
    }
    
    showFormMessage(message, type) {
        // Remove existing messages
        const existingMessage = document.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Create new message element
        const messageElement = document.createElement('div');
        messageElement.className = `form-message form-message-${type}`;
        messageElement.innerHTML = `
            <div class="message-content">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    ${type === 'success' ? 
                        '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22,4 12,14.01 9,11.01"></polyline>' :
                        '<circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line>'
                    }
                </svg>
                <span>${message}</span>
            </div>
        `;
        
        // Insert message after form
        const form = document.getElementById('contactForm');
        form.parentNode.insertBefore(messageElement, form.nextSibling);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (messageElement.parentNode) {
                messageElement.remove();
            }
        }, 5000);
    }
    
    setupTypingEffect() {
        const subtitle = document.querySelector('.hero .subtitle');
        if (!subtitle) return;
        
        const phrases = [
            'who loves solving real-world problems',
            'with a drive for innovation',
            'blending code and creativity'
        ];
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        
        // Create a measurement element to calculate exact width needed
        const measureElement = document.createElement('span');
        measureElement.style.visibility = 'hidden';
        measureElement.style.position = 'absolute';
        measureElement.style.fontSize = '1.8rem';
        measureElement.style.fontFamily = getComputedStyle(subtitle).fontFamily;
        document.body.appendChild(measureElement);
        
        // Find the width of the longest phrase
        let maxWidth = 0;
        phrases.forEach(phrase => {
            measureElement.textContent = phrase;
            const width = measureElement.offsetWidth;
            if (width > maxWidth) maxWidth = width;
        });
        
        // Clean up measurement element
        document.body.removeChild(measureElement);
        
        // Create the main container with exact width
        const container = document.createElement('div');
        container.style.width = (maxWidth + 20) + 'px'; // Add some padding
        container.style.height = '2.2rem';
        container.style.display = 'flex';
        container.style.alignItems = 'center';
        container.style.justifyContent = 'center';
        container.style.margin = '0 auto';
        container.style.position = 'relative';
        
        // Create a wrapper for text and cursor
        const textWrapper = document.createElement('div');
        textWrapper.style.position = 'absolute';
        textWrapper.style.left = '50%';
        textWrapper.style.top = '50%';
        textWrapper.style.transform = 'translate(-50%, -50%)';
        textWrapper.style.whiteSpace = 'nowrap';
        textWrapper.style.display = 'flex';
        textWrapper.style.alignItems = 'center';
        
        // Create text display element
        const textDisplay = document.createElement('span');
        
        // Create cursor element
        const cursor = document.createElement('span');
        cursor.textContent = '|';
        cursor.style.color = '#4dd0e1';
        cursor.style.animation = 'blink 1s infinite';
        cursor.style.marginLeft = '2px';
        
        // Add blink animation to CSS if not exists
        if (!document.querySelector('#blink-animation')) {
            const style = document.createElement('style');
            style.id = 'blink-animation';
            style.textContent = `
                @keyframes blink {
                    0%, 50% { opacity: 1; }
                    51%, 100% { opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
        
        textWrapper.appendChild(textDisplay);
        textWrapper.appendChild(cursor);
        container.appendChild(textWrapper);
        
        // Clear existing content and add our container
        subtitle.innerHTML = '';
        subtitle.appendChild(container);
        
        const typeEffect = () => {
            const currentPhrase = phrases[phraseIndex];
            
            if (isDeleting) {
                const displayText = currentPhrase.substring(0, charIndex - 1);
                textDisplay.textContent = displayText;
                charIndex--;
            } else {
                const displayText = currentPhrase.substring(0, charIndex + 1);
                textDisplay.textContent = displayText;
                charIndex++;
            }
            
            let typeSpeed = isDeleting ? 50 : 100;
            
            if (!isDeleting && charIndex === currentPhrase.length) {
                typeSpeed = 2000; // Pause at end
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typeSpeed = 500;
            }
            
            setTimeout(typeEffect, typeSpeed);
        };
        
        // Set initial text to prevent flash
        textDisplay.textContent = 'who loves solving real-world problems';
        
        // Start typing effect after initial animation
        setTimeout(() => {
            charIndex = phrases[0].length;
            isDeleting = true;
            typeEffect();
        }, 3000);
    }
    
    setupMobileMenu() {
        // Check if mobile menu toggle already exists
        const existingToggle = document.querySelector('.mobile-menu-toggle');
        if (existingToggle) {
            return; // Already exists, don't create another one
        }
        
        // Create mobile menu toggle
        const nav = document.querySelector('nav .nav-container');
        const mobileToggle = document.createElement('button');
        mobileToggle.className = 'mobile-menu-toggle';
        mobileToggle.innerHTML = '☰';
        mobileToggle.style.cssText = `
            display: none;
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            padding: 5px;
        `;
        
        nav.appendChild(mobileToggle);
        
        // Add mobile styles (check if not already added)
        const existingStyles = document.getElementById('mobile-menu-styles');
        if (!existingStyles) {
            const mobileStyles = document.createElement('style');
            mobileStyles.id = 'mobile-menu-styles';
            mobileStyles.textContent = `
                @media (max-width: 768px) {
                    .mobile-menu-toggle {
                        display: block !important;
                    }
                    
                    .nav-links {
                        position: absolute;
                        top: 100%;
                        left: 0;
                        right: 0;
                        background: rgba(0, 0, 0, 0.95);
                        flex-direction: column;
                        padding: 20px;
                        transform: translateY(-100%);
                        opacity: 0;
                        visibility: hidden;
                        transition: all 0.3s ease;
                    }
                    
                    .nav-links.active {
                        display: flex !important;
                        transform: translateY(0);
                        opacity: 1;
                        visibility: visible;
                    }
                    
                    .nav-links li {
                        margin: 10px 0;
                    }
                }
            `;
            document.head.appendChild(mobileStyles);
        }
        
        // Toggle functionality
        mobileToggle.addEventListener('click', () => {
            const navLinks = document.querySelector('.nav-links');
            navLinks.classList.toggle('active');
        });
    }
    
    setupThemeToggle() {
        // This could be expanded for light/dark theme switching
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
        
        // Listen for theme changes
        prefersDark.addEventListener('change', (e) => {
            this.updateTheme(e.matches ? 'dark' : 'light');
        });
    }
    
    updateTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        
        // Save preference
        localStorage.setItem('preferred-theme', theme);
    }
    
    setupSkillsInteraction() {
        const skillTags = document.querySelectorAll('.skill-tag');
        
        skillTags.forEach(tag => {
            tag.addEventListener('mouseenter', () => {
                // Add subtle interaction feedback
                tag.style.transform = 'scale(1.05) translateY(-2px)';
            });
            
            tag.addEventListener('mouseleave', () => {
                tag.style.transform = '';
            });
            
            tag.addEventListener('click', () => {
                // Could expand to show more details about the skill
                this.showSkillDetails(tag.textContent);
            });
        });
    }
    
    showSkillDetails(skillName) {
        // Placeholder for skill details modal or tooltip
        console.log(`Showing details for: ${skillName}`);
        
        // Track skill interest
        this.trackEvent('skill_interest', { skill: skillName });
    }
    
    setupProjectsInteraction() {
        const projectCards = document.querySelectorAll('.project-card');
        
        projectCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-8px)';
                card.style.boxShadow = '0 15px 35px rgba(0, 245, 255, 0.15), 0 5px 15px rgba(0, 0, 0, 0.1)';
                card.style.transition = 'all 0.3s ease';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
                card.style.boxShadow = '';
                card.style.transition = 'all 0.3s ease';
            });
            
            card.addEventListener('click', () => {
                const title = card.querySelector('.project-title').textContent;
                this.trackEvent('project_view', { project: title });
            });
        });
    }
    
    setupProjectsCarousel() {
        // Wait for Swiper library to be available
        if (typeof Swiper === 'undefined') {
            console.warn('Swiper library not loaded yet, retrying...');
            setTimeout(() => this.setupProjectsCarousel(), 100);
            return;
        }
        
        const projectsSwiper = new Swiper('.projects-swiper', {
            // Carousel configuration
            slidesPerView: 'auto',
            spaceBetween: 30,
            centeredSlides: true,
            loop: true,
            autoplay: {
                delay: 10000, // 10 seconds
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
            },
            
            // Responsive breakpoints
            breakpoints: {
                320: {
                    slidesPerView: 1,
                    spaceBetween: 20,
                    centeredSlides: true,
                },
                768: {
                    slidesPerView: 1.5,
                    spaceBetween: 25,
                    centeredSlides: true,
                },
                1024: {
                    slidesPerView: 2,
                    spaceBetween: 30,
                    centeredSlides: false,
                },
                1200: {
                    slidesPerView: 2,
                    spaceBetween: 40,
                    centeredSlides: false,
                }
            },
            
            // Navigation arrows
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            
            // Pagination dots
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
                dynamicBullets: true,
                dynamicMainBullets: 3,
            },
            
            // Effects and transitions
            effect: 'slide',
            speed: 800,
            
            // Touch/drag settings
            touchRatio: 1,
            touchAngle: 45,
            grabCursor: true,
            
            // Accessibility
            a11y: {
                prevSlideMessage: 'Previous project',
                nextSlideMessage: 'Next project',
                firstSlideMessage: 'This is the first project',
                lastSlideMessage: 'This is the last project',
            },
            
            // Event callbacks
            on: {
                init: function() {
                    console.log('Projects carousel initialized');
                },
                slideChange: function() {
                    // Track slide changes for analytics
                    if (window.personalWebsite) {
                        window.personalWebsite.trackEvent('project_carousel_slide', {
                            slide_index: this.activeIndex,
                            slide_count: this.slides.length
                        });
                    }
                },
                autoplayStart: function() {
                    console.log('Carousel autoplay started');
                },
                autoplayStop: function() {
                    console.log('Carousel autoplay stopped');
                }
            }
        });
        
        // Store reference for potential later use
        this.projectsSwiper = projectsSwiper;
        
        // Add keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                projectsSwiper.slidePrev();
            } else if (e.key === 'ArrowRight') {
                projectsSwiper.slideNext();
            }
        });
        
        // Pause autoplay when page is not visible
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                projectsSwiper.autoplay.stop();
            } else {
                projectsSwiper.autoplay.start();
            }
        });
    }
    
    setupPerformanceOptimizations() {
        // Lazy load images when they come into view
        this.setupLazyLoading();
        
        // Preload critical resources
        this.preloadCriticalResources();
        
        // Monitor performance
        this.monitorPerformance();
    }
    
    setupLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });
            
            images.forEach(img => imageObserver.observe(img));
        } else {
            // Fallback for older browsers
            images.forEach(img => {
                img.src = img.dataset.src;
            });
        }
    }
    
    preloadCriticalResources() {
        // Preload fonts if not already loaded
        const fontPreload = document.createElement('link');
        fontPreload.rel = 'preload';
        fontPreload.as = 'font';
        fontPreload.type = 'font/woff2';
        fontPreload.crossOrigin = 'anonymous';
        
        // Add critical CSS if needed
        const criticalCSS = document.createElement('style');
        criticalCSS.textContent = `
            .hero { will-change: transform; }
            .fade-in { will-change: opacity, transform; }
        `;
        document.head.appendChild(criticalCSS);
    }
    
    monitorPerformance() {
        // Monitor Core Web Vitals if supported
        if ('web-vital' in window) {
            // This would require the web-vitals library
            // getCLS(console.log);
            // getFID(console.log);
            // getLCP(console.log);
        }
        
        // Simple performance monitoring
        window.addEventListener('load', () => {
            const perfData = performance.timing;
            const loadTime = perfData.loadEventEnd - perfData.navigationStart;
            
            this.trackEvent('page_performance', {
                load_time: loadTime,
                dom_ready: perfData.domContentLoadedEventEnd - perfData.navigationStart
            });
        });
    }
    
    trackEvent(eventName, properties = {}) {
        // Placeholder for analytics tracking
        console.log(`Event: ${eventName}`, properties);
        
        // Example integration with Google Analytics
        if (typeof gtag !== 'undefined') {
            gtag('event', eventName, properties);
        }
        
        // Example integration with other analytics platforms
        if (typeof analytics !== 'undefined') {
            analytics.track(eventName, properties);
        }
    }
    
    // Utility function for debouncing
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    // Utility function for throttling
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
}

// Error handling
window.addEventListener('error', (e) => {
    console.error('JavaScript error:', e.error);
    // You could send this to an error tracking service
});

// Initialize the website when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const website = new PersonalWebsite();
    
    // Store reference globally for carousel callbacks
    window.personalWebsite = website;
    
    // Add loading complete class to body
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations or reduce activity when tab is not visible
        document.body.classList.add('page-hidden');
    } else {
        document.body.classList.remove('page-hidden');
    }
});

// Export for potential use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PersonalWebsite;
}
