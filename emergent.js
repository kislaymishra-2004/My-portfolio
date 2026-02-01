// ========================================
// PREMIUM PORTFOLIO - INTERACTIVE FEATURES
// ========================================

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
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

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        if (hamburger) {
            hamburger.classList.remove('active');
        }
    });
});

// ========================================
// SCROLL-BASED IMAGE ANIMATION
// Profile Image Parallax & Scale Effect
// ========================================

const profileImage = document.getElementById('profileImage');
const imageContainer = document.querySelector('.image-container');

if (profileImage && imageContainer) {
    window.addEventListener('scroll', () => {
        const scrollPosition = window.pageYOffset;
        const aboutSection = document.querySelector('.about');
        
        if (aboutSection) {
            const aboutTop = aboutSection.offsetTop;
            const aboutHeight = aboutSection.offsetHeight;
            const windowHeight = window.innerHeight;
            
            // Calculate when about section is in viewport
            const scrollInSection = scrollPosition - aboutTop + windowHeight;
            const sectionProgress = scrollInSection / (aboutHeight + windowHeight);
            
            if (sectionProgress >= 0 && sectionProgress <= 1) {
                // Parallax effect - move image vertically
                const parallaxSpeed = 50;
                const yOffset = (sectionProgress - 0.5) * parallaxSpeed;
                
                // Scale effect - image scales between 0.95 and 1.05
                const minScale = 0.95;
                const maxScale = 1.05;
                const scale = minScale + (sectionProgress * (maxScale - minScale));
                
                // Rotation effect - subtle tilt
                const rotation = (sectionProgress - 0.5) * 3; // -1.5 to 1.5 degrees
                
                // Apply transforms
                imageContainer.style.transform = `translateY(${yOffset}px) scale(${scale}) rotate(${rotation}deg)`;
                
                // Optional: Add shadow intensity based on scroll
                const shadowIntensity = 20 + (sectionProgress * 40);
                imageContainer.style.boxShadow = `
                    0 ${shadowIntensity}px ${shadowIntensity * 3}px rgba(0, 0, 0, 0.4),
                    inset 0 0 0 1px rgba(212, 175, 55, ${0.2 + sectionProgress * 0.3})
                `;
            }
        }
    });
}

// ========================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ========================================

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

// Observe elements for fade-in animation
const animateElements = document.querySelectorAll('.project-card, .skill-item, .contact-item');
animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ========================================
// PROJECT CARD TILT EFFECT
// ========================================

const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// ========================================
// CONTACT FORM HANDLING
// ========================================

const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        
        // Here you would typically send the data to a server
        // For now, we'll just show a success message
        
        alert('Thank you for your message! I\'ll get back to you soon.');
        contactForm.reset();
    });
}

// ========================================
// CURSOR TRAIL EFFECT (PREMIUM TOUCH)
// ========================================

const createCursorTrail = () => {
    let particles = [];
    const maxParticles = 15;
    
    document.addEventListener('mousemove', (e) => {
        if (particles.length >= maxParticles) {
            const oldParticle = particles.shift();
            if (oldParticle && oldParticle.parentNode) {
                oldParticle.parentNode.removeChild(oldParticle);
            }
        }
        
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = e.clientX + 'px';
        particle.style.top = e.clientY + 'px';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.background = 'rgba(212, 175, 55, 0.5)';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        particle.style.transition = 'all 0.5s ease-out';
        
        document.body.appendChild(particle);
        particles.push(particle);
        
        setTimeout(() => {
            particle.style.opacity = '0';
            particle.style.transform = 'scale(0)';
        }, 50);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
            particles = particles.filter(p => p !== particle);
        }, 550);
    });
};

// Initialize cursor trail (optional - can be removed if too much)
// Uncomment the line below to enable cursor trail
// createCursorTrail();

// ========================================
// TYPING EFFECT FOR HERO SUBTITLE (OPTIONAL)
// ========================================

const typeWriter = (element, text, speed = 50) => {
    let i = 0;
    element.textContent = '';
    
    const type = () => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    };
    
    type();
};

// Uncomment to enable typing effect
// const heroSubtitle = document.querySelector('.hero-subtitle');
// if (heroSubtitle) {
//     const originalText = heroSubtitle.textContent;
//     window.addEventListener('load', () => {
//         setTimeout(() => {
//             typeWriter(heroSubtitle, originalText, 50);
//         }, 1000);
//     });
// }

// ========================================
// SKILLS ANIMATION ON HOVER
// ========================================

const skillItems = document.querySelectorAll('.skill-item');

skillItems.forEach((skill, index) => {
    skill.style.animationDelay = `${index * 0.1}s`;
    
    skill.addEventListener('mouseenter', () => {
        skill.style.background = 'linear-gradient(135deg, rgba(212, 175, 55, 0.1), rgba(229, 228, 226, 0.05))';
    });
    
    skill.addEventListener('mouseleave', () => {
        skill.style.background = 'var(--color-dark-gray)';
    });
});

// ========================================
// SCROLL PROGRESS INDICATOR
// ========================================

const createScrollProgress = () => {
    const progressBar = document.createElement('div');
    progressBar.style.position = 'fixed';
    progressBar.style.top = '0';
    progressBar.style.left = '0';
    progressBar.style.height = '3px';
    progressBar.style.background = 'linear-gradient(90deg, var(--color-gold), var(--color-platinum))';
    progressBar.style.zIndex = '9999';
    progressBar.style.transition = 'width 0.1s ease';
    progressBar.style.boxShadow = '0 0 10px rgba(212, 175, 55, 0.5)';
    
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
};

// Initialize scroll progress indicator
createScrollProgress();

console.log('Portfolio loaded successfully! American Express premium theme activated.');