const components = {
    navbar: `
    <header>
        <nav class="nav-container">
            <a href="index.html" class="logo">IT <span>Karin</span></a>
            <ul class="nav-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About</a></li>
                <li><a href="projects.html">Projects</a></li>
                <li><a href="contact.html">Contact</a></li>
            </ul>
            <div class="mobile-menu-btn" id="mobile-menu-btn">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </nav>
    </header>
    `,
    footer: `
    <footer>
        <div class="footer-content">
            <div class="footer-logo">IT <span>Karin</span></div>
            <p>&copy; 2026 Karina Athapa. All Rights Reserved.</p>
            <div class="social-links">
                <a href="#"><i class="fab fa-linkedin"></i> LinkedIn</a>
                <a href="#"><i class="fab fa-github"></i> GitHub</a>
                <a href="#"><i class="fas fa-envelope"></i> Email</a>
            </div>
        </div>
    </footer>
    `
};

document.addEventListener('DOMContentLoaded', () => {
    const navPlaceholder = document.getElementById('navbar-placeholder');
    const footerPlaceholder = document.getElementById('footer-placeholder');

    if (navPlaceholder) {
        navPlaceholder.innerHTML = components.navbar;
    }

    if (footerPlaceholder) {
        footerPlaceholder.innerHTML = components.footer;
    }

    // Basic mobile menu toggle logic
    const menuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuBtn.classList.toggle('open');
        });
    }
});
