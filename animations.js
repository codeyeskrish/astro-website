/* ==========================================================================
   ANIMATIONS.JS - Scroll Animations & Visual Effects
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function() {
    initScrollAnimations();
    initCardHoverEffects();
    initParallaxEffect();
});

/* ========================================================================== */
/* SCROLL-TRIGGERED ANIMATIONS */
/* ========================================================================== */

function initScrollAnimations() {
    // Observe all cards and sections for animations
    observeElementsOnScroll('.service-card', 'fade-in', 100);
    observeElementsOnScroll('.testimonial-card', 'fade-in', 150);
    observeElementsOnScroll('.stat-card', 'fade-in', 100);
    observeElementsOnScroll('.story-card', 'fade-in', 100);
    observeElementsOnScroll('.contact-card', 'fade-in', 100);
    observeElementsOnScroll('.gallery-item', 'fade-in', 80);
    observeElementsOnScroll('.event-testimonial', 'fade-in', 100);
    
    // Grid animations
    observeGridOnScroll('.services-grid');
    observeGridOnScroll('.testimonials-grid');
    observeGridOnScroll('.stats-grid');
    observeGridOnScroll('.stories-grid');
    observeGridOnScroll('.gallery-grid');
}

/**
 * Observer for individual elements with staggered animation
 */
function observeElementsOnScroll(selector, animationClass, staggerDelay) {
    const elements = document.querySelectorAll(selector);
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting && !entry.target.classList.contains(animationClass)) {
                // Stagger animation
                setTimeout(() => {
                    entry.target.classList.add(animationClass);
                }, index * staggerDelay);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    elements.forEach(element => observer.observe(element));
}

/**
 * Observer for grid animations
 */
function observeGridOnScroll(selector) {
    const grids = document.querySelectorAll(selector);
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const items = entry.target.children; // Use .children instead of querySelectorAll('> *')
                for (let i = 0; i < items.length; i++) {
                    const item = items[i];
                    if (!item.classList.contains('fade-in')) {
                        setTimeout(() => {
                            item.classList.add('fade-in');
                        }, i * 100);
                    }
                }
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    grids.forEach(grid => observer.observe(grid));
}

/* ========================================================================== */
/* CARD HOVER EFFECTS */
/* ========================================================================== */

function initCardHoverEffects() {
    const cards = document.querySelectorAll(
        '.service-card, .testimonial-card, .stat-card, .story-card, .contact-card, .gallery-item, .event-testimonial'
    );
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease-out';
        });
        
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) * 0.05;
            const rotateY = (centerX - x) * 0.05;
            
            // Subtle 3D effect on hover
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        });
    });
}

/* ========================================================================== */
/* PARALLAX EFFECT */
/* ========================================================================== */

function initParallaxEffect() {
    const hero = document.querySelector('.hero');
    const heroImage = document.querySelector('.hero-image');
    
    if (!hero) return;
    
    window.addEventListener('scroll', throttle(function() {
        const scrolled = window.pageYOffset;
        const heroBounds = hero.getBoundingClientRect();
        
        // Only apply parallax while hero is visible
        if (heroBounds.bottom > 0) {
            if (heroImage) {
                heroImage.style.transform = `translateY(${scrolled * 0.5}px)`;
            }
        }
    }, 16));
}

/* ========================================================================== */
/* NUMBER COUNTER ANIMATION */
/* ========================================================================== */

function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const target = parseInt(element.textContent.match(/\d+/)[0]);
                let current = 0;
                
                const increment = target / 50; // 50 steps
                const counter = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        element.textContent = element.textContent.replace(/\d+/, target);
                        clearInterval(counter);
                    } else {
                        element.textContent = element.textContent.replace(/\d+/, Math.floor(current));
                    }
                }, 30);
                
                observer.unobserve(element);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

// Call counter animation on page load
setTimeout(animateCounters, 500);

/* ========================================================================== */
/* BUTTON RIPPLE EFFECT */
/* ========================================================================== */

function initButtonRipple() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// Initialize button ripple effect
document.addEventListener('DOMContentLoaded', initButtonRipple);

/* ========================================================================== */
/* UTILITY FUNCTIONS */
/* ========================================================================== */

/**
 * Throttle function for performance optimization
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Debounce function for performance optimization
 */
function debounce(func, wait) {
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

/**
 * Request animation frame for smooth animations
 */
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        
        element.textContent = Math.floor(progress * (end - start) + start);
        
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    
    window.requestAnimationFrame(step);
}

/* ========================================================================== */
/* PAGE LOAD ANIMATION */
/* ========================================================================== */

// Add fade-in animation to body when page loads
window.addEventListener('load', function() {
    document.body.style.opacity = '1';
    document.body.style.transition = 'opacity 0.3s ease-in';
});

// Log when animations are initialized
console.log('✨ Animations module loaded successfully');
