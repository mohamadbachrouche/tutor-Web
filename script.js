document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle Logic
    const toggleButton = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const VALID_THEMES = ['light', 'dark'];

    // Check local storage for preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme && VALID_THEMES.includes(savedTheme)) {
        htmlElement.setAttribute('data-theme', savedTheme);
    } else {
        // Default to system preference if no save
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        htmlElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
    }

    if (toggleButton) {
        toggleButton.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

            htmlElement.setAttribute('data-theme', newTheme);
            if (VALID_THEMES.includes(newTheme)) {
                localStorage.setItem('theme', newTheme);
            }
        });
    }

    // Parallax Scroll + Floating Effect for Symbols
    const symbols = document.querySelectorAll('.symbol');
    if (symbols.length === 0) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let time = 0;
    let animationId = null;

    function animate() {
        time += 0.05;
        const scrollY = window.scrollY;

        symbols.forEach((symbol, index) => {
            const speed = parseFloat(symbol.getAttribute('data-speed')) || 0.2;
            // Floating effect (sine wave)
            const floatOffset = Math.sin(time + index) * 10;
            // Scroll parallax effect
            const scrollOffset = scrollY * speed * 0.5;

            // Combine both translation and add rotation
            symbol.style.transform = `translate3d(0, ${scrollOffset + floatOffset}px, 0) rotate(${scrollOffset * 0.2}deg)`;
        });

        animationId = requestAnimationFrame(animate);
    }

    function startAnimation() {
        if (animationId === null) {
            animationId = requestAnimationFrame(animate);
        }
    }

    function stopAnimation() {
        if (animationId !== null) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }
    }

    startAnimation();

    // Pause animation when tab is hidden to save CPU
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            stopAnimation();
        } else {
            startAnimation();
        }
    });
});
