document.addEventListener("DOMContentLoaded", () => {
    
    // 1. MOBILE MENU
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');
    
    // Grab all the anchor tags inside the navigation links
    const navItems = document.querySelectorAll('.nav-links li a');

    // Toggle menu when clicking the hamburger icon
    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenu.classList.toggle('is-active');
    });

    // THE FIX: Loop through each link and close the menu when clicked
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileMenu.classList.remove('is-active');
        });
    });

    // 2. SCROLL EFFECTS
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        window.scrollY > 50 ? navbar.classList.add('scrolled') : navbar.classList.remove('scrolled');
    });

    // 3. REVEAL OBSERVER
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); 
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
});