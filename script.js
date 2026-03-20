document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle Logic
    const toggleButton = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Check local storage for preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
    } else {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        htmlElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
    }

    toggleButton.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // Parallax Scroll + Floating Effect for Symbols
    const symbols = document.querySelectorAll('.symbol');
    let time = 0;

    function animate() {
        time += 0.05;
        const scrollY = window.scrollY;

        symbols.forEach((symbol, index) => {
            const speed = parseFloat(symbol.getAttribute('data-speed'));
            const floatOffset = Math.sin(time + index) * 10;
            const scrollOffset = scrollY * speed * 0.5;
            symbol.style.transform = `translate3d(0, ${scrollOffset + floatOffset}px, 0) rotate(${scrollOffset * 0.2}deg)`;
        });

        requestAnimationFrame(animate);
    }

    animate();

    // Mobile Hamburger Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelectorAll('.nav-links a');
    const nav = document.querySelector('.nav-links');

    function openMobileNav() {
        document.body.classList.add('nav-open');
        hamburger.setAttribute('aria-expanded', 'true');
    }

    function closeMobileNav() {
        document.body.classList.remove('nav-open');
        hamburger.setAttribute('aria-expanded', 'false');
    }

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            if (document.body.classList.contains('nav-open')) {
                closeMobileNav();
            } else {
                openMobileNav();
            }
        });
    }

    // Close nav when a nav link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMobileNav();
        });
    });

    // Close nav when clicking outside
    document.addEventListener('click', (e) => {
        if (!document.body.classList.contains('nav-open')) return;
        const clickedInsideNav = nav && nav.contains(e.target);
        const clickedHamburger = hamburger && hamburger.contains(e.target);
        if (!clickedInsideNav && !clickedHamburger) {
            closeMobileNav();
        }
    });

    // Escape key closes mobile nav & focus trapping
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
            closeMobileNav();
            hamburger.focus();
        }

        if (e.key === 'Tab' && document.body.classList.contains('nav-open')) {
            const focusableElements = nav.querySelectorAll(
                'a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
            );
            const focusable = Array.from(focusableElements);
            focusable.unshift(hamburger);

            const firstFocusable = focusable[0];
            const lastFocusable = focusable[focusable.length - 1];

            if (e.shiftKey) {
                if (document.activeElement === firstFocusable) {
                    e.preventDefault();
                    lastFocusable.focus();
                }
            } else {
                if (document.activeElement === lastFocusable) {
                    e.preventDefault();
                    firstFocusable.focus();
                }
            }
        }
    });

    // Active Nav Link on Scroll (IntersectionObserver)
    const sectionIds = ['hero', 'about', 'subjects', 'pricing', 'testimonials', 'contact'];
    const sections = sectionIds
        .map(id => document.getElementById(id))
        .filter(Boolean);

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));

    // Header Background on Scroll
    const header = document.querySelector('header');

    function handleHeaderScroll() {
        if (!header) return;
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
    handleHeaderScroll();

    // Contact Form Handling
    const contactForm = document.querySelector('#contact form');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const existingMsg = contactForm.querySelector('.form-success-message');
            if (existingMsg) existingMsg.remove();

            const message = document.createElement('p');
            message.className = 'form-success-message';
            message.textContent = 'Danke für Ihre Nachricht! Ich melde mich bald bei Ihnen.';
            message.style.cssText = 'color: var(--accent-color); font-weight: 600; margin-top: 1rem; text-align: center;';
            contactForm.appendChild(message);

            contactForm.reset();

            setTimeout(() => {
                message.remove();
            }, 5000);
        });
    }
});
