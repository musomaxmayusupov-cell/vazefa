// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe animated elements
document.querySelectorAll('[class*="animate-"]').forEach(el => {
    observer.observe(el);
});

// Add hover effects to showcase cards
const showcaseCards = document.querySelectorAll('.showcase-card');
showcaseCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// Mobile menu toggle (if needed in future)
function initMobileMenu() {
    // Add mobile menu functionality here if needed
    const navMenu = document.querySelector('.nav-menu');
    
    // Responsive behavior
    const handleResize = () => {
        if (window.innerWidth <= 768) {
            if (navMenu) navMenu.style.display = 'none';
        } else {
            if (navMenu) navMenu.style.display = 'flex';
        }
    };
    
    window.addEventListener('resize', handleResize);
    handleResize();
}

// Initialize mobile menu
initMobileMenu();

// Log for development
console.log('Landify website loaded successfully!');
