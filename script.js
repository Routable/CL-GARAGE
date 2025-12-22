// Hero Background Carousel
(function() {
    const images = [
        'images/banner/cl-garage-bg-1.png',
        'images/banner/cl-garage-bg-2.png',
        'images/banner/cl-garage-bg-3.png',
        'images/banner/cl-garage-bg-4.png',
        'images/banner/cl-garage-bg-5.png',
        'images/banner/cl-garage-bg-6.png',
        'images/banner/cl-garage-bg-7.png',
        'images/banner/cl-garage-bg-8.png',
        'images/banner/cl-garage-bg-9.png',
        'images/banner/cl-garage-bg-10.png'
    ];

    const slides = document.querySelectorAll('.hero-bg-slide');
    if (slides.length < 2) return; // Need at least 2 slides for crossfade

    let currentIndex = Math.floor(Math.random() * images.length); // Random start
    let currentSlide = 0;
    let isInitialized = false;
    let rotationInterval = null;

    // Preload and initialize first image - only show when loaded
    const firstImage = new Image();
    firstImage.onload = function() {
        slides[0].style.backgroundImage = `url('${images[currentIndex]}')`;
        // Small delay to ensure CSS is ready
        requestAnimationFrame(() => {
            slides[0].classList.add('active');
            isInitialized = true;
            
            // Start rotation after first image is displayed
            rotationInterval = setInterval(rotateBackground, 6000);
        });
        
        // Preload next image after first is showing
        currentIndex = (currentIndex + 1) % images.length;
        const secondImage = new Image();
        secondImage.onload = function() {
            slides[1].style.backgroundImage = `url('${images[currentIndex]}')`;
        };
        secondImage.src = images[currentIndex];
    };
    
    // Handle load errors
    firstImage.onerror = function() {
        console.error('Failed to load initial background image:', images[currentIndex]);
        // Try next image
        currentIndex = (currentIndex + 1) % images.length;
        firstImage.src = images[currentIndex];
    };
    
    firstImage.src = images[currentIndex];

    function rotateBackground() {
        if (!isInitialized) return; // Don't rotate until initialized
        const activeSlide = currentSlide;
        const nextSlide = (currentSlide + 1) % slides.length;

        // Prepare the next image index for after this transition
        const nextImageIndex = (currentIndex + 1) % images.length;
        
        // Preload the next image before displaying
        const preloadImg = new Image();
        preloadImg.onload = function() {
            // Set the background image on the next slide
            slides[nextSlide].style.backgroundImage = `url('${images[currentIndex]}')`;
            
            // Force a reflow to ensure the background is set before transition
            void slides[nextSlide].offsetWidth;
            
            // Start crossfade - both slides will be visible during transition
            slides[nextSlide].classList.add('active');
            slides[activeSlide].classList.remove('active');

            // After transition completes, prepare the now-inactive slide with the next image
            setTimeout(() => {
                currentIndex = nextImageIndex;
                // Preload the image that will be used two rotations from now
                const futurePreload = new Image();
                futurePreload.src = images[currentIndex];
            }, 2100);

            currentSlide = nextSlide;
        };
        
        preloadImg.onerror = function() {
            console.error('Failed to load background image:', images[currentIndex]);
            // Skip to next image
            currentIndex = nextImageIndex;
        };
        
        preloadImg.src = images[currentIndex];
    }
})();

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

// Observe service cards for animations
document.addEventListener('DOMContentLoaded', () => {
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
                access_key: 'f7923c54-e9b7-4e3e-9436-ef2fe0fcd5b8',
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

// Swap hero banner for mobile devices
function swapBannerForMobile() {
    const heroBanner = document.querySelector('.hero-banner');
    if (!heroBanner) return;
    
    // Check if screen width is mobile (480px or less)
    if (window.matchMedia('(max-width: 480px)').matches) {
        heroBanner.src = 'images/post_it_banner_header_mobile.png';
    } else {
        heroBanner.src = 'images/post_it_banner_header.png';
    }
}

// Run on page load
swapBannerForMobile();

// Run on window resize
window.addEventListener('resize', swapBannerForMobile);
