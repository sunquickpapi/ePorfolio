// ===================================
// PORTFOLIO INTERACTIVE FUNCTIONALITY
// Inspired by minimalist interactions
// ===================================

// === SMOOTH SCROLL NAVIGATION ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

            // Close mobile menu if open
            const navLinks = document.getElementById('navLinks');
            const mobileMenuToggle = document.getElementById('mobileMenuToggle');
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                mobileMenuToggle.textContent = '☰';
            }
        }
    });
});

// === NAVBAR SCROLL EFFECT ===
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 50) {
        navbar.classList.add('scrolled');
        navbar.style.padding = '0.75rem 0';
    } else {
        navbar.classList.remove('scrolled');
        navbar.style.padding = 'var(--spacing-md) 0';
    }
});

// === MOBILE MENU TOGGLE ===
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navLinks = document.getElementById('navLinks');

mobileMenuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');

    // Toggle icon
    if (navLinks.classList.contains('active')) {
        mobileMenuToggle.textContent = '✕';
        navLinks.style.display = 'flex';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.flexDirection = 'column';
        navLinks.style.background = 'white';
        navLinks.style.padding = '1rem';
        navLinks.style.borderBottom = '1px solid var(--glass-border)';
    } else {
        mobileMenuToggle.textContent = '☰';
        navLinks.style.display = 'none';
    }
});

// === SCROLL REVEAL (SUBTLE) ===
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('section, .project-card, .stat-card').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// === FORM HANDLING ===
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        alert(`Thank you, ${name}! I'll get back to you at ${email} shortly.`);
        contactForm.reset();
    });
}

// Console Log
console.log('Minimalist Portfolio Initialized ✨');

// === PREVIEW MODAL & CAROUSEL LOGIC ===
const modal = document.getElementById('imageModal');
const openBtns = document.querySelectorAll('.open-modal-btn');
const closeBtn = document.getElementById('closeModalBtn');
const overlay = document.getElementById('modalOverlay');
const carouselContainer = document.getElementById('carouselContainer');
const carouselDots = document.getElementById('carouselDots');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let currentIndex = 0;
let autoSlideInterval;
let slides = [];
let dots = [];

function updateCarousel() {
    if (!carouselContainer || dots.length === 0) return;
    carouselContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex);
    });
}

function startAutoSlide() {
    stopAutoSlide();
    autoSlideInterval = setInterval(showNext, 4000);
}

function stopAutoSlide() {
    if (autoSlideInterval) clearInterval(autoSlideInterval);
}

function resetAutoSlide() {
    startAutoSlide();
}

function showNext() {
    if (slides.length === 0) return;
    currentIndex = (currentIndex + 1) % slides.length;
    updateCarousel();
}

function showPrev() {
    if (slides.length === 0) return;
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateCarousel();
}

// Dynamic Carousel Generation
function setupCarousel(imageUrls) {
    if (!carouselContainer || !carouselDots) return;

    // Clear existing
    carouselContainer.innerHTML = '';
    carouselDots.innerHTML = '';

    // Create slides
    imageUrls.forEach((url, index) => {
        const slide = document.createElement('div');
        slide.className = 'carousel-slide';
        const img = document.createElement('img');
        img.src = url.trim();
        img.alt = `Project Screenshot ${index + 1}`;
        slide.appendChild(img);
        carouselContainer.appendChild(slide);

        const dot = document.createElement('span');
        dot.className = 'dot';
        if (index === 0) dot.classList.add('active');
        dot.setAttribute('data-index', index);
        dot.addEventListener('click', () => {
            currentIndex = index;
            updateCarousel();
            resetAutoSlide();
        });
        carouselDots.appendChild(dot);
    });

    slides = carouselContainer.querySelectorAll('.carousel-slide');
    dots = carouselDots.querySelectorAll('.dot');
    currentIndex = 0;
    updateCarousel();
}

// Open Modal
openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();

        const imagesAttr = btn.getAttribute('data-images');
        const frameType = btn.getAttribute('data-frame') || 'phone';

        if (imagesAttr) {
            const imageUrls = imagesAttr.split(',');
            setupCarousel(imageUrls);

            // Set frame type
            const deviceFrame = document.getElementById('deviceFrame');
            if (deviceFrame) {
                deviceFrame.classList.remove('phone', 'laptop');
                deviceFrame.classList.add(frameType);
            }

            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            startAutoSlide();
        }
    });
});

// Close Modal
function closeModal() {
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        stopAutoSlide();
    }
}

if (closeBtn) closeBtn.addEventListener('click', closeModal);
if (overlay) overlay.addEventListener('click', closeModal);

// Carousel Navigation
if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        showNext();
        resetAutoSlide();
    });
}
if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        showPrev();
        resetAutoSlide();
    });
}

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (!modal || !modal.classList.contains('active')) return;

    if (e.key === 'ArrowRight') {
        showNext();
        resetAutoSlide();
    }
    if (e.key === 'ArrowLeft') {
        showPrev();
        resetAutoSlide();
    }
    if (e.key === 'Escape') closeModal();
});

// Touch Events
let touchStartX = 0;
let touchEndX = 0;

if (carouselContainer) {
    carouselContainer.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        stopAutoSlide();
    }, { passive: true });

    carouselContainer.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
        startAutoSlide();
    }, { passive: true });
}

function handleSwipe() {
    if (touchStartX - touchEndX > 50) {
        showNext();
    } else if (touchEndX - touchStartX > 50) {
        showPrev();
    }
}

