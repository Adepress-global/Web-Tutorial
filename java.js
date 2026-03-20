// ============================================
// Website Initialization
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('Website loaded successfully!');
    initializeNavigation();
    initializeButtons();
    initializeScrollAnimations();
    addPageInteractivity();
});

// ============================================
// Smooth Scrolling Navigation
// ============================================

function initializeNavigation() {
    const navLinks = document.querySelectorAll('.good a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Prevent default only for anchor links
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

// ============================================
// Button Click Handlers
// ============================================

function initializeButtons() {
    const ctas = document.querySelectorAll('div > a, .good a');
    
    ctas.forEach(button => {
        button.addEventListener('click', function(e) {
            // Add ripple effect
            createRipple(e, this);
            
            // Log button clicks
            console.log('Button clicked:', this.textContent);
            
            // Show feedback
            showNotification(this.textContent + ' clicked!');
        });
    });
}

// ============================================
// Ripple Effect Animation
// ============================================

function createRipple(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.position = 'absolute';
    ripple.style.width = size + 'px';
    ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.borderRadius = '50%';
    ripple.style.backgroundColor = 'rgba(255, 255, 255, 0.6)';
    ripple.style.animation = 'ripple 0.6s ease-out';
    ripple.style.pointerEvents = 'none';
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    // Remove ripple after animation
    setTimeout(() => ripple.remove(), 600);
}

// ============================================
// Scroll Animations
// ============================================

function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all h2, h3, p, li, and img elements
    const elementsToAnimate = document.querySelectorAll('h2, h3, p, li, img');
    elementsToAnimate.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });
}

// ============================================
// Notification System
// ============================================

function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.backgroundColor = '#2563eb';
    notification.style.color = 'white';
    notification.style.padding = '12px 24px';
    notification.style.borderRadius = '6px';
    notification.style.boxShadow = '0 4px 15px rgba(37, 99, 235, 0.3)';
    notification.style.zIndex = '1000';
    notification.style.animation = 'slideIn 0.3s ease-out';
    notification.style.fontWeight = '500';
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ============================================
// Page Interactivity
// ============================================

function addPageInteractivity() {
    // Add hover effects to images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('mouseenter', function() {
            this.style.filter = 'brightness(0.9)';
        });
        img.addEventListener('mouseleave', function() {
            this.style.filter = 'brightness(1)';
        });
    });
    
    // Animate counter for features
    const featureItems = document.querySelectorAll('.good li');
    featureItems.forEach((item, index) => {
        item.dataset.index = index + 1;
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Log page analytics
    logPageMetrics();
}

// ============================================
// Page Metrics & Analytics
// ============================================

function logPageMetrics() {
    console.log('=== Page Metrics ===');
    console.log('Page Title:', document.title);
    console.log('Total Elements:', document.querySelectorAll('*').length);
    console.log('Total Links:', document.querySelectorAll('a').length);
    console.log('Total Images:', document.querySelectorAll('img').length);
    console.log('Page Load Time:', performance.now().toFixed(2) + 'ms');
    console.log('====================');
}

// ============================================
// CSS Animation Keyframes (added via JavaScript)
// ============================================

const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// Welcome Message
// ============================================

console.log('%c Welcome to Learner\'s Hub! ', 'background: #2563eb; color: white; padding: 10px 20px; border-radius: 4px; font-weight: bold;');
console.log('JavaScript is active and running successfully!');