// ============================================
// ADVANCED CLAUDE-INSPIRED PORTFOLIO
// ============================================

// AI Assistant Easter Egg
const aiAssistant = document.getElementById('aiAssistant');
if (aiAssistant) {
    aiAssistant.addEventListener('click', () => {
        const messages = [
            "🤖 Claude here! This portfolio is stunning!",
            "✨ I like your style of building things",
            "🚀 Your projects are amazing!",
            "💡 Keep creating great experiences!",
            "🎨 Design + Code = Magic",
            "🔮 The future is being built here"
        ];
        
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        alert(randomMessage);
        
        // Create celebration animation
        createConfetti();
    });
}

function createConfetti() {
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = ['#7c3aed', '#3b82f6', '#06b6d4'][Math.floor(Math.random() * 3)];
        confetti.style.borderRadius = '50%';
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-10px';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '10000';
        confetti.style.animation = `fall ${2 + Math.random() * 1}s linear forwards`;
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 3000);
    }
    
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes fall {
            to {
                transform: translateY(${window.innerHeight + 100}px) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Smooth scrolling navigation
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

// Enhanced navbar background with parallax
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const scrollY = window.scrollY;
    
    if (scrollY > 50) {
        navbar.style.background = 'rgba(15, 23, 42, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(124, 58, 237, 0.1)';
    } else {
        navbar.style.background = 'rgba(15, 23, 42, 0.8)';
        navbar.style.boxShadow = 'none';
    }
    
    // Advanced parallax effect for floating cards
    const floatingCards = document.querySelectorAll('.floating-card');
    floatingCards.forEach((card, index) => {
        const offset = scrollY * (0.2 + index * 0.1);
        const rotation = scrollY * 0.05 * (index % 2 === 0 ? 1 : -1);
        card.style.transform = `translateY(${offset}px) rotate(${rotation}deg)`;
    });
    
    // Morphing effect for blobs based on scroll
    const blobs = document.querySelectorAll('.blob');
    blobs.forEach((blob, index) => {
        const morphAmount = Math.sin(scrollY * 0.01 + index) * 20;
        blob.style.filter = `blur(${60 + morphAmount}px)`;
    });
});

// Enhanced AI Assistant button interaction
const aiAssistantBtn = document.querySelector('.ai-assistant-btn');
if (aiAssistantBtn) {
    aiAssistantBtn.addEventListener('mouseover', () => {
        aiAssistantBtn.style.transform = 'scale(1.15) rotate(10deg)';
    });
    aiAssistantBtn.addEventListener('mouseleave', () => {
        aiAssistantBtn.style.transform = 'scale(1) rotate(0deg)';
    });
}

// Active nav link indicator with animation
function updateActiveNavLink() {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = 'var(--primary-color)';
            link.style.opacity = '1';
        } else {
            link.style.color = 'var(--text-secondary)';
            link.style.opacity = '0.7';
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);

// Animated counter for stats
const observerOptions = {
    threshold: 0.3,
    rootMargin: '0px 0px -100px 0px'
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            const statElements = entry.target.querySelectorAll('.stat h3');
            statElements.forEach(element => {
                const finalValue = parseInt(element.textContent);
                if (!isNaN(finalValue)) {
                    animateCounter(element, finalValue);
                    entry.target.classList.add('counted');
                }
            });
        }
    });
}, observerOptions);

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 60;
    const duration = 2000;
    const startTime = Date.now();

    function update() {
        const elapsed = Date.now() - startTime;
        if (elapsed < duration) {
            current = Math.floor((elapsed / duration) * target);
            element.textContent = current + (target === 100 ? '%' : '+');
            requestAnimationFrame(update);
        } else {
            element.textContent = target + (target === 100 ? '%' : '+');
        }
    }
    update();
}

const aboutSection = document.querySelector('.about-stats');
if (aboutSection) {
    counterObserver.observe(aboutSection);
}

// Intersection Observer for scroll animations
const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe project cards and skill categories
document.querySelectorAll('.project-card, .skill-category').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    animationObserver.observe(el);
});

// Skill progress bars animation
const skillProgressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.skill-progress');
            progressBars.forEach(bar => {
                const targetWidth = window.getComputedStyle(bar).getPropertyValue('--width') || '80';
                // Extract width from inline style
                const skillItem = bar.closest('.skill-item');
                const skillName = skillItem.querySelector('.skill-name').textContent;
                
                let width = 80;
                if (skillName.includes('React')) width = 95;
                if (skillName.includes('Vue')) width = 85;
                if (skillName.includes('TypeScript')) width = 90;
                if (skillName.includes('CSS')) width = 92;
                if (skillName.includes('Node')) width = 88;
                if (skillName.includes('Python')) width = 82;
                if (skillName.includes('Figma')) width = 88;
                if (skillName.includes('UI/UX')) width = 87;
                if (skillName.includes('Git')) width = 84;
                if (skillName.includes('Cloud')) width = 80;
                
                setTimeout(() => {
                    bar.style.width = width + '%';
                }, 100);
            });
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-bar').forEach(bar => {
    skillProgressObserver.observe(bar.closest('.skill-item'));
});

// Enhanced project card interactions
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Calculate rotation based on mouse position
        const rotateX = ((y - rect.height / 2) / rect.height) * 10;
        const rotateY = ((x - rect.width / 2) / rect.width) * 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        
        // Add glow effect
        const centerX = x / rect.width;
        const centerY = y / rect.height;
        card.style.setProperty('--light-x', `${centerX * 100}%`);
        card.style.setProperty('--light-y', `${centerY * 100}%`);
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
});

// Add light reflection effect to project cards
const projectStyleSheet = document.createElement('style');
projectStyleSheet.innerHTML = `
    .project-card::after {
        content: '';
        position: absolute;
        top: var(--light-y, 50%);
        left: var(--light-x, 50%);
        width: 200px;
        height: 200px;
        background: radial-gradient(circle, rgba(255, 255, 255, 0.1), transparent);
        transform: translate(-50%, -50%);
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.3s ease;
    }
    
    .project-card:hover::after {
        opacity: 1;
    }
`;
document.head.appendChild(projectStyleSheet);

// Enhanced parallax for floating cards with mouse movement
const floatingCards = document.querySelectorAll('.floating-card');
document.addEventListener('mousemove', (e) => {
    const mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    const mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    
    floatingCards.forEach((card, index) => {
        const moveX = mouseX * 20 * (index + 1);
        const moveY = mouseY * 20 * (index + 1);
        
        card.style.transform = `translate(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px))`;
    });
});

// Contact form enhanced handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const formData = new FormData(this);
        const button = this.querySelector('button');
        const originalText = button.textContent;
        
        // Disable button and show success state
        button.disabled = true;
        button.textContent = '✓ Message Sent!';
        button.style.background = 'linear-gradient(135deg, #10b981, #14b8a6)';
        button.style.transform = 'scale(1.05)';
        button.style.boxShadow = '0 0 30px rgba(16, 185, 129, 0.5)';
        
        // Simulate form submission
        setTimeout(() => {
            // Reset form
            this.reset();
            
            // Reset button after 3 seconds
            setTimeout(() => {
                button.disabled = false;
                button.textContent = originalText;
                button.style.background = '';
                button.style.transform = '';
                button.style.boxShadow = '';
            }, 2000);
        }, 500);
    });
    
    // Enhanced form input interactions
    const formInputs = contactForm.querySelectorAll('input, textarea');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.style.transform = 'scale(1.01)';
            this.style.boxShadow = '0 0 20px rgba(124, 58, 237, 0.3), inset 0 0 10px rgba(124, 58, 237, 0.1)';
        });
        
        input.addEventListener('blur', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = '';
        });
        
        input.addEventListener('input', function() {
            // Add ripple effect on value change
            const ripple = document.createElement('div');
            ripple.style.position = 'absolute';
            ripple.style.width = '100px';
            ripple.style.height = '100px';
            ripple.style.background = 'rgba(124, 58, 237, 0.5)';
            ripple.style.borderRadius = '50%';
            ripple.style.pointerEvents = 'none';
            ripple.style.animation = `expand 0.6s ease-out`;
            this.parentElement.style.position = 'relative';
            this.parentElement.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// Advanced cursor follower with gradient
const cursorFollower = document.createElement('div');
cursorFollower.className = 'cursor-follower';
document.body.appendChild(cursorFollower);

// Create glow effect style
const styleSheet = document.createElement('style');
styleSheet.innerHTML = `
    .cursor-follower {
        width: 400px;
        height: 400px;
        position: fixed;
        pointer-events: none;
        z-index: 1;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(124, 58, 237, 0.25) 0%, transparent 70%);
        filter: blur(80px);
        display: none;
        transition: opacity 0.3s ease;
    }
    
    @media (min-width: 1024px) {
        .cursor-follower {
            display: block;
        }
    }
    
    @keyframes expand {
        0% {
            transform: scale(0);
            opacity: 1;
        }
        100% {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(styleSheet);

let mouseX = 0;
let mouseY = 0;
let followerX = 0;
let followerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function updateFollower() {
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    
    cursorFollower.style.left = (followerX - 200) + 'px';
    cursorFollower.style.top = (followerY - 200) + 'px';
    
    requestAnimationFrame(updateFollower);
}

updateFollower();

// Disable cursor follower on touch devices
if ('ontouchstart' in window) {
    cursorFollower.style.display = 'none';
}

// Keyboard navigation for sections
document.addEventListener('keydown', (e) => {
    const sections = document.querySelectorAll('section');
    let currentIndex = 0;
    
    sections.forEach((section, index) => {
        if (section.getBoundingClientRect().top <= 100) {
            currentIndex = index;
        }
    });
    
    if (e.key === 'ArrowRight' && currentIndex < sections.length - 1) {
        sections[currentIndex + 1].scrollIntoView({ behavior: 'smooth' });
    } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        sections[currentIndex - 1].scrollIntoView({ behavior: 'smooth' });
    }
});

// Dynamic button effects
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.pointerEvents = 'none';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.5)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s ease-out';
        
        const rect = this.getBoundingClientRect();
        ripple.style.width = ripple.style.height = '20px';
        ripple.style.left = (e.clientX - rect.left - 10) + 'px';
        ripple.style.top = (e.clientY - rect.top - 10) + 'px';
        
        // Add ripple animation
        const style = document.createElement('style');
        style.innerHTML = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    });
});

// Page load animation
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease';

// Scroll reveal animations with stagger effect
const revealElements = document.querySelectorAll('[data-reveal]');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('revealed');
            }, index * 100);
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => {
    revealObserver.observe(el);
});

// Smooth scroll for nav links with offset
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const element = document.querySelector(href);
        
        if (element) {
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const elementPosition = element.offsetTop - navHeight;
            
            window.scrollTo({
                top: elementPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Add typing effect to hero title (optional - currently disabled for instant display)
const heroTitle = document.querySelector('.hero-title');
if (heroTitle && !heroTitle.classList.contains('no-typing')) {
    // Title is displayed instantly - typing effect disabled
    // Uncomment below to enable typing effect:
    /*
    const originalHTML = heroTitle.innerHTML;
    heroTitle.innerHTML = '';
    let index = 0;
    
    function typeText() {
        if (index < originalHTML.length) {
            heroTitle.innerHTML += originalHTML[index];
            index++;
            setTimeout(typeText, 30);
        }
    }
    
    window.addEventListener('load', () => {
        setTimeout(typeText, 500);
    });
    */
}

// Responsive design adjustments
function handleResize() {
    if (window.innerWidth < 768) {
        document.body.style.fontSize = '14px';
    }
}

window.addEventListener('resize', handleResize);
handleResize();

// Performance optimization: debounce scroll events
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }
    scrollTimeout = window.requestAnimationFrame(() => {
        updateActiveNavLink();
    });
}, { passive: true });

console.log('🚀 Advanced Portfolio loaded with stunning animations!');
