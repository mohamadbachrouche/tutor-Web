document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle Logic
    const toggleButton = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    
    // Check local storage for preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
    } else {
        // Default to system preference if no save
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
