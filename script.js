// Typed.js animation for rotating roles
var typed = new Typed(".text", {
    strings: ["Full Stack Developer", "React Developer", "Node.js Enthusiast", "Music Lover 🎵", "Vi Box Creator"],
    typeSpeed: 100,
    backSpeed: 60,
    loop: true,
    backDelay: 1500
});

// Active navbar highlighting on scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.navbar a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Smooth scrolling for navigation
document.querySelectorAll('.navbar a, .btn-box, .project-link').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href && href !== '#' && href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Contact form submission
const form = document.getElementById('contactForm');
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const msg = document.getElementById('message').value.trim();
        
        if (name === '' || email === '' || msg === '') {
            alert('⚠️ Please fill in all fields before sending.');
            return;
        }
        if (!email.includes('@') || !email.includes('.')) {
            alert('📧 Please enter a valid email address.');
            return;
        }
        
        const btn = form.querySelector('button');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="bx bx-loader-alt bx-spin"></i> Sending...';
        btn.disabled = true;
        
        setTimeout(() => {
            alert(`✨ Thank you ${name}! Your message has been received. I'll get back to you very soon.`);
            form.reset();
            btn.innerHTML = originalText;
            btn.disabled = false;
        }, 1000);
    });
}

// Header background change on scroll
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.background = 'rgba(8, 27, 41, 0.98)';
        header.style.backdropFilter = 'blur(12px)';
    } else {
        header.style.background = 'rgba(8, 27, 41, 0.9)';
    }
});

// Animation on scroll for cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-card, .project-card, .achievement-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.5s ease';
    observer.observe(el);
});