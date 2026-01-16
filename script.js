// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!menuToggle.contains(e.target) && !mobileMenu.contains(e.target)) {
        mobileMenu.classList.remove('active');
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Header background on scroll
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        header.style.background = 'rgba(10, 10, 10, 0.98)';
    } else {
        header.style.background = 'rgba(10, 10, 10, 0.95)';
    }

    lastScroll = currentScroll;
});

// Reviews Slider
const reviewsTrack = document.querySelector('.reviews-track');
const reviewCards = document.querySelectorAll('.review-card');
const prevBtn = document.querySelector('.slider-btn.prev');
const nextBtn = document.querySelector('.slider-btn.next');

let currentIndex = 0;
let cardsToShow = 3;

// Calculate cards to show based on window width
function updateCardsToShow() {
    const width = window.innerWidth;
    if (width <= 768) {
        cardsToShow = 1;
    } else if (width <= 1024) {
        cardsToShow = 2;
    } else {
        cardsToShow = 3;
    }
}

// Update slider position
function updateSlider() {
    const cardWidth = reviewCards[0].offsetWidth;
    const gap = 24; // spacing-md in pixels
    const offset = -(currentIndex * (cardWidth + gap));
    reviewsTrack.style.transform = `translateX(${offset}px)`;
}

// Next button
nextBtn.addEventListener('click', () => {
    const maxIndex = reviewCards.length - cardsToShow;
    if (currentIndex < maxIndex) {
        currentIndex++;
        updateSlider();
    }
});

// Previous button
prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
        updateSlider();
    }
});

// Update on window resize
window.addEventListener('resize', () => {
    updateCardsToShow();
    currentIndex = 0;
    updateSlider();
});

// Initialize
updateCardsToShow();
updateSlider();

// Simple AOS (Animate on Scroll) implementation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
        }
    });
}, observerOptions);

// Observe all elements with data-aos attribute
document.querySelectorAll('[data-aos]').forEach((element) => {
    observer.observe(element);
});

// Auto-advance reviews slider
let autoSlideInterval;

function startAutoSlide() {
    autoSlideInterval = setInterval(() => {
        const maxIndex = reviewCards.length - cardsToShow;
        if (currentIndex < maxIndex) {
            currentIndex++;
        } else {
            currentIndex = 0;
        }
        updateSlider();
    }, 5000); // Change slide every 5 seconds
}

function stopAutoSlide() {
    clearInterval(autoSlideInterval);
}

// Start auto-slide
startAutoSlide();

// Stop auto-slide when user interacts with controls
nextBtn.addEventListener('click', () => {
    stopAutoSlide();
    setTimeout(startAutoSlide, 10000); // Resume after 10 seconds
});

prevBtn.addEventListener('click', () => {
    stopAutoSlide();
    setTimeout(startAutoSlide, 10000); // Resume after 10 seconds
});

// Pause auto-slide when hovering over reviews
const reviewsSlider = document.querySelector('.reviews-slider');
reviewsSlider.addEventListener('mouseenter', stopAutoSlide);
reviewsSlider.addEventListener('mouseleave', startAutoSlide);
