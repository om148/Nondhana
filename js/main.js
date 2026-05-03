document.addEventListener('DOMContentLoaded', () => {

    /* === Mobile Menu Toggle === */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    /* === Dynamic "Day & Night" Real-Time Sky === */
    function updateSky() {
        const hour = new Date().getHours();
        const root = document.documentElement;

        if (hour >= 6 && hour < 12) {
            // Morning: Soft sunrise flares (Yellow/Orange)
            root.style.setProperty('--sky-flare-1', 'rgba(245, 158, 11, 0.15)');
            root.style.setProperty('--sky-flare-2', 'rgba(245, 239, 235, 0.1)');
        } else if (hour >= 12 && hour < 17) {
            // Day: Bright Sky Blue flares
            root.style.setProperty('--sky-flare-1', 'rgba(200, 217, 230, 0.15)');
            root.style.setProperty('--sky-flare-2', 'rgba(200, 217, 230, 0.1)');
        } else if (hour >= 17 && hour < 20) {
            // Evening: Sunset orange/pink flares
            root.style.setProperty('--sky-flare-1', 'rgba(239, 68, 68, 0.15)');
            root.style.setProperty('--sky-flare-2', 'rgba(245, 158, 11, 0.1)');
        } else {
            // Night: Ambient Teal (Default)
            root.style.setProperty('--sky-flare-1', 'rgba(86, 124, 141, 0.15)');
            root.style.setProperty('--sky-flare-2', 'rgba(86, 124, 141, 0.1)');
        }
    }
    updateSky(); // Initialize on load




    /* === Hero Image Slider === */
    const slides = document.querySelectorAll('.hero-slider .slide');
    let currentSlide = 0;

    function nextSlide() {
        if (slides.length === 0) return;
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }

    if (slides.length > 0) {
        setInterval(nextSlide, 5000); // Change image every 5 seconds
    }

    /* === Animated Statistics === */
    const counters = document.querySelectorAll('.counter');
    let hasAnimated = false;

    function animateCounters() {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000; // ms
            const increment = target / (duration / 16); // 60fps

            let current = 0;
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.innerText = Math.ceil(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target;
                }
            };
            updateCounter();
        });
    }

    // Intersection Observer for Stats section
    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !hasAnimated) {
                animateCounters();
                hasAnimated = true;
            }
        }, { threshold: 0.5 });

        observer.observe(statsSection);
    }

    /* === Navbar Scroll Effect === */
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    /* === Premium Scroll River Effect === */
    const riverContainer = document.createElement('div');
    riverContainer.classList.add('scroll-river-container');
    const river = document.createElement('div');
    river.classList.add('scroll-river');
    riverContainer.appendChild(river);
    document.body.appendChild(riverContainer);

    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        river.style.height = scrolled + '%';

        // Add extra glow when actively scrolling down
        if (scrolled > 2) {
            river.classList.add('flowing');
        } else {
            river.classList.remove('flowing');
        }
    });

});
