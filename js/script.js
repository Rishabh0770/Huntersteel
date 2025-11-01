// HunterSteel Website JavaScript

// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// DOM Elements
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const langToggle = document.getElementById('langToggle');
const langDropdown = document.getElementById('langDropdown');
const chatbotBtn = document.getElementById('chatbotBtn');
const chatbotWindow = document.getElementById('chatbotWindow');
const contactForm = document.getElementById('contactForm');
const submitMessage = document.getElementById('submitMessage');

// Hero Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % totalSlides;
    slides[currentSlide].classList.add('active');
}

// Start hero slider
setInterval(nextSlide, 5000);

// Particles Animation
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = window.innerWidth < 768 ? 30 : 80; // Fewer particles on mobile
    
    // Clear existing particles
    particlesContainer.innerHTML = '';
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 3 + 1;
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        const opacity = Math.random() * 0.3 + 0.05;
        const animationDuration = Math.random() * 10 + 10;
        const animationDelay = Math.random() * 5;
        
        particle.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            opacity: ${opacity};
            animation-duration: ${animationDuration}s;
            animation-delay: ${animationDelay}s;
            box-shadow: 0 0 4px rgba(255,255,255,0.2);
        `;
        
        particlesContainer.appendChild(particle);
    }
}

// Initialize particles
createParticles();

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    const isOpen = !mobileMenu.classList.contains('hidden');
    mobileMenuBtn.innerHTML = isOpen ? '<i class="fas fa-times text-xl"></i>' : '<i class="fas fa-bars text-xl"></i>';
});

// Language Dropdown
langToggle.addEventListener('click', (e) => {
    e.preventDefault();
    langDropdown.classList.toggle('hidden');
});

// Close dropdowns when clicking outside
document.addEventListener('click', (e) => {
    if (!langToggle.contains(e.target) && !langDropdown.contains(e.target)) {
        langDropdown.classList.add('hidden');
    }
    
    if (!mobileMenuBtn.contains(e.target) && !mobileMenu.contains(e.target)) {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars text-xl"></i>';
    }
});

// Smooth Scrolling for anchor links
document.addEventListener('click', (e) => {
    if (e.target.matches('.smooth-scroll') || e.target.closest('.smooth-scroll')) {
        e.preventDefault();
        const target = e.target.getAttribute('href') || e.target.closest('.smooth-scroll').getAttribute('href');
        
        if (target && target.startsWith('#')) {
            const element = document.querySelector(target);
            if (element) {
                element.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    }
});

// Counter Animation
function animateCounter(counter) {
    const target = parseInt(counter.getAttribute('data-target'));
    const current = parseInt(counter.textContent);
    const increment = target / 100;
    
    if (current < target) {
        counter.textContent = Math.ceil(current + increment);
        setTimeout(() => animateCounter(counter), 20);
    } else {
        counter.textContent = target;
    }
}

// Intersection Observer for counters
const counters = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => {
    counterObserver.observe(counter);
});

// Chatbot Toggle
chatbotBtn.addEventListener('click', () => {
    chatbotWindow.classList.toggle('hidden');
    chatbotWindow.classList.toggle('show');
});

// Close chatbot when clicking outside
document.addEventListener('click', (e) => {
    if (!chatbotBtn.contains(e.target) && !chatbotWindow.contains(e.target)) {
        chatbotWindow.classList.add('hidden');
        chatbotWindow.classList.remove('show');
    }
});

// Contact Form Handler
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        message: formData.get('message')
    };
    
    // Simulate form submission
    console.log('Form Data:', data);
    
    // Show success message
    submitMessage.classList.remove('hidden');
    
    // Reset form
    contactForm.reset();
    
    // Hide success message after 5 seconds
    setTimeout(() => {
        submitMessage.classList.add('hidden');
    }, 5000);
});

// Resize handler for particles
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        createParticles();
    }, 250);
});

// Performance optimization: Pause animations when page is not visible
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations
        document.body.style.animationPlayState = 'paused';
    } else {
        // Resume animations
        document.body.style.animationPlayState = 'running';
    }
});

// Service Card Hover Effects
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'scale(1.03) translateY(-3px)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'scale(1) translateY(0)';
    });
});

// Loading state for images
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        if (img.complete) {
            img.classList.remove('loading');
        } else {
            img.classList.add('loading');
            img.addEventListener('load', () => {
                img.classList.remove('loading');
            });
        }
    });
});

// Navbar menu items smooth scroll
const navLinks = document.querySelectorAll('nav a[href^="#"]');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 120; // Account for fixed navbar
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            mobileMenu.classList.add('hidden');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars text-xl"></i>';
        }
    });
});

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
    // Close dropdowns and menus with Escape key
    if (e.key === 'Escape') {
        langDropdown.classList.add('hidden');
        mobileMenu.classList.add('hidden');
        chatbotWindow.classList.add('hidden');
        chatbotWindow.classList.remove('show');
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars text-xl"></i>';
    }
});

// Scroll to top functionality (can be added if needed)
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Add scroll to top button if page is long
let scrollToTopBtn;
window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        if (!scrollToTopBtn) {
            scrollToTopBtn = document.createElement('button');
            scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
            scrollToTopBtn.className = 'fixed bottom-20 right-6 z-40 w-12 h-12 bg-gray-900 hover:bg-gray-800 text-white rounded-full shadow-lg transition-all duration-300 opacity-75 hover:opacity-100';
            scrollToTopBtn.addEventListener('click', scrollToTop);
            document.body.appendChild(scrollToTopBtn);
        }
    } else if (scrollToTopBtn) {
        scrollToTopBtn.remove();
        scrollToTopBtn = null;
    }
});

// Analytics tracking (placeholder)
function trackEvent(eventName, eventData) {
    console.log('Track Event:', eventName, eventData);
    // Integrate with Google Analytics or other tracking service
}

// Track form submissions
contactForm.addEventListener('submit', () => {
    trackEvent('form_submit', { form: 'contact' });
});

// Track button clicks
document.querySelectorAll('a, button').forEach(element => {
    element.addEventListener('click', (e) => {
        const text = element.textContent.trim() || element.getAttribute('aria-label') || 'Unknown';
        trackEvent('button_click', { text: text });
    });
});

console.log('HunterSteel website loaded successfully!');