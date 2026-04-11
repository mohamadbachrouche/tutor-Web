document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle Logic
    // Note: initial theme is already applied by the inline script in <head>
    // to avoid a flash of unstyled content (FOUC).
    const toggleButton = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    if (toggleButton) {
        toggleButton.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

            htmlElement.setAttribute('data-theme', newTheme);
            try {
                localStorage.setItem('theme', newTheme);
            } catch (e) {
                /* localStorage may be unavailable (e.g., privacy mode) */
            }
        });
    }

    // Parallax Scroll + Floating Effect for Symbols
    // Respect the user's reduced-motion preference.
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotionQuery.matches) {
        return;
    }

    const symbols = document.querySelectorAll('.symbol');
    let time = 0;

    function animate() {
        time += 0.05;
        const scrollY = window.scrollY;

        symbols.forEach((symbol, index) => {
            const speed = parseFloat(symbol.getAttribute('data-speed')) || 0;
            // Floating effect (sine wave)
            const floatOffset = Math.sin(time + index) * 10;
            // Scroll parallax effect
            const scrollOffset = scrollY * speed * 0.5;

            // Combine both translation and add rotation
            symbol.style.transform = `translate3d(0, ${scrollOffset + floatOffset}px, 0) rotate(${scrollOffset * 0.2}deg)`;
        });

        requestAnimationFrame(animate);
    }

    animate();
});
