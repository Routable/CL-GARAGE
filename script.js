// Gallery images
const galleryImages = [
    'images/468392295_122180696618089010_8376432081881293387_n.jpg',
    'images/468392523_122180696420089010_4878263504062293803_n.jpg',
    'images/468396219_122180696612089010_3098517617118926488_n.jpg',
    'images/468943546_122181648626089010_1142612297869676178_n.jpg',
    'images/469992638_122182953338089010_2207688720511222901_n.jpg',
    'images/470136107_122183248916089010_5211484808652831343_n.jpg',
    'images/470175839_122183005148089010_8634956580778405808_n.jpg',
    'images/470797252_122184041192089010_4992250282398241288_n.jpg',
    'images/470884084_122184215954089010_1093415500512629845_n.jpg',
    'images/471049567_122184069392089010_242391431341914184_n.jpg',
    'images/473077776_122186821736089010_4126034159607947473_n.jpg',
    'images/474516570_122187956126089010_8235443722447263072_n.jpg',
    'images/474812323_122188316948089010_5715833003451321533_n.jpg',
    'images/490298316_122199167324089010_8153817747175219380_n.jpg',
    'images/527058997_122215010264089010_1540425227165182264_n.jpg',
    'images/528579072_122215010246089010_5501764990787813057_n.jpg',
    'images/586717721_122228950322089010_7820275353866029325_n.jpg',
    'images/IMG_0547.jpeg',
    'images/IMG_7841.jpeg',
    'images/IMG_7848.jpeg'
];

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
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

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Load gallery images
function loadGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    
    galleryImages.forEach((image, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.setAttribute('data-index', index);
        
        const img = document.createElement('img');
        img.src = image;
        img.alt = `Curtis Lacroix's Garage - Project ${index + 1}`;
        img.loading = 'lazy';
        
        galleryItem.appendChild(img);
        galleryGrid.appendChild(galleryItem);
        
        // Add click event for lightbox
        galleryItem.addEventListener('click', () => openLightbox(index));
    });
}

// Lightbox functionality
let currentImageIndex = 0;
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');

function openLightbox(index) {
    currentImageIndex = index;
    lightboxImg.src = galleryImages[index];
    lightbox.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function showPrevImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    lightboxImg.src = galleryImages[currentImageIndex];
}

function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    lightboxImg.src = galleryImages[currentImageIndex];
}

// Lightbox event listeners
lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', showPrevImage);
lightboxNext.addEventListener('click', showNextImage);

// Close lightbox when clicking outside the image
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    if (lightbox.style.display === 'block') {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showPrevImage();
        if (e.key === 'ArrowRight') showNextImage();
    }
});

// Intersection Observer for fade-in animations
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

// Observe service cards and gallery items for animations
document.addEventListener('DOMContentLoaded', () => {
    loadGallery();
    
    // Add fade-in animation styles
    const animatedElements = document.querySelectorAll('.service-card, .info-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Add active state to navigation links based on scroll position
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.pageYOffset + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) navLink.classList.add('active');
        }
    });
});

// Contact Form with Anti-Bot Protection
let mathAnswer = 0;

function generateMathQuestion() {
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    mathAnswer = num1 + num2;
    document.getElementById('mathQuestion').textContent = `${num1} + ${num2}`;
}

// Initialize math question on page load
document.addEventListener('DOMContentLoaded', () => {
    generateMathQuestion();
});

// Handle form submission
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Check honeypot field (should be empty)
    const honeypot = document.getElementById('website').value;
    if (honeypot !== '') {
        console.log('Bot detected via honeypot');
        return false;
    }

    // Check math answer
    const userMathAnswer = parseInt(document.getElementById('mathAnswer').value);
    if (userMathAnswer !== mathAnswer) {
        showMessage('Please answer the anti-spam question correctly.', 'error');
        return false;
    }

    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        service: document.getElementById('service').value,
        message: document.getElementById('message').value,
        to: 'curtislacroixsgarage@gmail.com'
    };

    // Show loading state
    const submitBtn = contactForm.querySelector('.submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline';

    try {
        // Using Web3Forms (free email service for static sites)
        const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                access_key: '06926681-5ca4-4bba-ad52-3cd56923e3b2',
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                service: formData.service,
                message: formData.message,
                subject: `New Contact Form Submission from ${formData.name}`,
                from_name: 'Curtis Lacroix\'s Garage Website',
                replyto: formData.email
            })
        });

        const result = await response.json();

        if (response.ok) {
            showMessage('Thank you! Your message has been sent successfully. We\'ll get back to you soon!', 'success');
            contactForm.reset();
            generateMathQuestion();
        } else {
            throw new Error(result.message || 'Something went wrong');
        }
    } catch (error) {
        console.error('Form submission error:', error);
        // Fallback to mailto link
        const mailtoLink = `mailto:curtislacroixsgarage@gmail.com?subject=Contact from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(
            `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nService: ${formData.service}\n\nMessage:\n${formData.message}`
        )}`;
        window.location.href = mailtoLink;
        showMessage('Opening your email client...', 'success');
    } finally {
        // Reset button state
        submitBtn.disabled = false;
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
    }
});

function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    formMessage.style.display = 'block';

    // Auto-hide success messages after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }
}
