// Scroll Animations and Effects
class ScrollAnimations {
    constructor() {
        this.navbar = document.getElementById('navbar');
        this.fadeElements = document.querySelectorAll('.fade-in');
        this.isScrolling = false;
        
        this.init();
    }
    
    init() {
        this.setupScrollListeners();
        this.setupIntersectionObserver();
        this.handleInitialScroll();
    }
    
    setupScrollListeners() {
        let ticking = false;
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    this.handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        });
    }
    
    handleScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Update navbar appearance
        this.updateNavbar(scrollTop);
        
        // Update scroll indicator if it exists
        this.updateScrollIndicator();
    }
    
    updateNavbar(scrollTop) {
        if (!this.navbar) return;
        
        if (scrollTop > 50) {
            this.navbar.classList.add('scrolled');
        } else {
            this.navbar.classList.remove('scrolled');
        }
    }
    
    updateScrollIndicator() {
        const indicator = document.querySelector('.scroll-indicator');
        if (!indicator) return;
        
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        
        indicator.style.width = scrolled + '%';
    }
    
    setupIntersectionObserver() {
        const options = {
            root: null,
            rootMargin: '0px 0px -100px 0px',
            threshold: 0.1
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // Add stagger animation to child elements
                    this.addStaggerAnimation(entry.target);
                }
            });
        }, options);
        
        this.fadeElements.forEach(element => {
            observer.observe(element);
        });
    }
    
    addStaggerAnimation(element) {
        const children = element.querySelectorAll('.skill-category, .stat-card, .project-card, .experience-item');
        
        children.forEach((child, index) => {
            setTimeout(() => {
                child.classList.add('stagger-animation');
            }, index * 100);
        });
    }
    
    handleInitialScroll() {
        // Handle elements that are already in view on page load
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        this.handleScroll();
        
        // Check for elements already in view
        this.fadeElements.forEach(element => {
            const rect = element.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            
            if (rect.top < windowHeight * 0.8) {
                element.classList.add('visible');
                this.addStaggerAnimation(element);
            }
        });
    }
}

// Smooth Scrolling for Navigation Links
class SmoothScroll {
    constructor() {
        this.links = document.querySelectorAll('a[href^="#"]');
        this.init();
    }
    
    init() {
        this.links.forEach(link => {
            link.addEventListener('click', this.handleClick.bind(this));
        });
    }
    
    handleClick(e) {
        e.preventDefault();
        
        const targetId = e.currentTarget.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            
            // Update active nav link
            this.updateActiveNavLink(targetId);
        }
    }
    
    updateActiveNavLink(targetId) {
        const navLinks = document.querySelectorAll('.nav-links a');
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            
            if (link.getAttribute('href') === targetId) {
                link.classList.add('active');
            }
        });
    }
}

// Parallax Effect for Hero Section
class ParallaxEffect {
    constructor() {
        this.hero = document.querySelector('.hero');
        this.heroContent = document.querySelector('.hero-content');
        
        if (this.hero && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            this.init();
        }
    }
    
    init() {
        window.addEventListener('scroll', this.handleParallax.bind(this));
    }
    
    handleParallax() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        if (this.heroContent) {
            this.heroContent.style.transform = `translateY(${rate}px)`;
        }
    }
}

// Active Section Tracking
class ActiveSectionTracker {
    constructor() {
        this.sections = document.querySelectorAll('section[id]');
        this.navLinks = document.querySelectorAll('.nav-links a');
        
        this.init();
    }
    
    init() {
        this.setupIntersectionObserver();
    }
    
    setupIntersectionObserver() {
        const options = {
            root: null,
            rootMargin: '-50% 0px -50% 0px',
            threshold: 0
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.updateActiveNavLink(`#${entry.target.id}`);
                }
            });
        }, options);
        
        this.sections.forEach(section => {
            observer.observe(section);
        });
    }
    
    updateActiveNavLink(activeId) {
        this.navLinks.forEach(link => {
            link.classList.remove('active');
            
            if (link.getAttribute('href') === activeId) {
                link.classList.add('active');
            }
        });
    }
}

// Initialize all scroll-related functionality
document.addEventListener('DOMContentLoaded', () => {
    new ScrollAnimations();
    new SmoothScroll();
    new ParallaxEffect();
    new ActiveSectionTracker();
    
    // Add scroll indicator to body if needed
    const scrollIndicator = document.createElement('div');
    scrollIndicator.className = 'scroll-indicator';
    scrollIndicator.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0;
        height: 3px;
        background: linear-gradient(45deg, #00f5ff, #ff00f5);
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(scrollIndicator);
});
