// DOM Elements
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');
const carouselTrack = document.getElementById('carousel-track');
const dots = document.querySelectorAll('.dot');
const modal = document.getElementById('project-modal');
const closeModal = document.querySelector('.close');
const projectCards = document.querySelectorAll('.project-card');
const contactForm = document.getElementById('contact-form');
const hireBtn = document.querySelector('.hire-btn');

// Carousel functionality
let currentSlide = 0;
const totalSlides = dots.length;

function showSlide(index) {
    currentSlide = index;
    const translateX = -index * 100;
    carouselTrack.style.transform = translateX(${translateX}%);
    
    // Update dots
    dots.forEach((dot, i) => {
        if (i === index) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

// Auto-slide carousel
function autoSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

// Start auto-slide
let slideInterval = setInterval(autoSlide, 4000);

// Dot click handlers
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        clearInterval(slideInterval);
        showSlide(index);
        slideInterval = setInterval(autoSlide, 4000);
    });
});

// Navigation active link
function updateActiveNav() {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === #${current}) {
            link.classList.add('active');
        }
    });
}

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Hire me button scroll to contact
hireBtn.addEventListener('click', () => {
    document.getElementById('contact').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
});

// Modal functionality
projectCards.forEach(card => {
    card.addEventListener('click', () => {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });
});

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Contact form handling
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = formData.get('name') || e.target[0].value;
    const email = formData.get('email') || e.target[1].value;
    const subject = formData.get('subject') || e.target[2].value;
    const message = formData.get('message') || e.target[3].value;
    
    // Basic form validation
    if (!name.trim() || !email.trim()) {
        alert('Please fill in all required fields.');
        return;
    }
    
    if (!isValidEmail(email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // Simulate form submission
    const submitBtn = e.target.querySelector('.send-btn');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'SENDING...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        alert('Thank you for your message! I will get back to you soon.');
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 1500);
});

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Scroll animations
function animateOnScroll() {
    const elements = document.querySelectorAll('.project-card, .recommendation-card, .contact-form, .contact-info');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initialize scroll animations
function initScrollAnimations() {
    const elements = document.querySelectorAll('.project-card, .recommendation-card, .contact-form, .contact-info');
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
}

// Header background on scroll
function handleHeaderScroll() {
    const header = document.querySelector('.header');
    
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = 'none';
    }
}

// Typing effect for hero text
function typeWriter() {
    const heroTitle = document.querySelector('.hero-text h1');
    const text = "I'm Rayan Adirdard";
    let i = 0;
    
    heroTitle.textContent = '';
    
    function type() {
        if (i < text.length) {
            heroTitle.textContent += text.charAt(i);
            i++;
            setTimeout(type, 100);
        }
    }
    
    setTimeout(type, 500);
}

// Add floating animation to decorative shapes
function animateShapes() {
    const shapes = document.querySelectorAll('.shape');
    
    shapes.forEach((shape, index) => {
        const delay = index * 0.5;
        const duration = 3 + (index * 0.5);
        
        shape.style.animation = float ${duration}s ease-in-out ${delay}s infinite alternate;
    });
}

// CSS animation for floating shapes
function addFloatAnimation() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0% {
                transform: translateY(0px);
            }
            100% {
                transform: translateY(-20px);
            }
        }
    `;
    document.head.appendChild(style);
}

// Project filter functionality (bonus feature)
function filterProjects() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projects = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter projects
            projects.forEach(project => {
                if (filter === 'all' || project.dataset.category === filter) {
                    project.style.display = 'block';
                    project.style.animation = 'fadeIn 0.5s ease';
                } else {
                    project.style.display = 'none';
                }
            });
        });
    });
}

// Intersection Observer for better scroll animations
function initIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    const elementsToObserve = document.querySelectorAll('.project-card, .recommendation-card, .contact-form, .contact-info');
    elementsToObserve.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(element);
    });
}

// Event Listeners
window.addEventListener('scroll', () => {
    updateActiveNav();
    handleHeaderScroll();
    animateOnScroll();
});

window.addEventListener('load', () => {
    typeWriter();
    addFloatAnimation();
    animateShapes();
    initScrollAnimations();
    
    // Use Intersection Observer if supported, fallback to scroll animation
    if ('IntersectionObserver' in window) {
        initIntersectionObserver();
    } else {
        animateOnScroll();
    }
});

// Keyboard navigation for accessibility
document.addEventListener('keydown', (e) => {
    if (modal.style.display === 'block' && e.key === 'Escape') {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Console welcome message
console.log('%c👋 Welcome to Rayan Adirdard\'s Portfolio!', 'color: #ffa500; font-size: 16px; font-weight: bold;');
console.log('%cBuilt with vanilla HTML, CSS, and JavaScript', 'color: #333; font-size: 12px;');