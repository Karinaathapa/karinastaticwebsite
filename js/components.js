/**
 * Modular Components for Karina Thapa Portfolio
 * Injects shared Navbar and Footer across all pages
 */

document.addEventListener('DOMContentLoaded', () => {
    injectNavbar();
    injectFooter();
    setActiveLink();
});

function injectNavbar() {
    const header = document.createElement('header');
    header.innerHTML = `
        <nav>
            <a href="index.html" class="logo">Karina<span>.</span>Thapa</a>
            <ul class="nav-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About</a></li>
                <li><a href="skills.html">Skills</a></li>
                <li><a href="projects.html">Projects</a></li>
                <li><a href="contact.html">Contact</a></li>
            </ul>
            <div class="mobile-toggle" id="mobile-toggle">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </nav>
    `;
    document.body.prepend(header);

    // Mobile Toggle Logic
    const toggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (toggle) {
        toggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            toggle.classList.toggle('active');
        });
    }
}

function injectFooter() {
    const footer = document.createElement('footer');
    footer.innerHTML = `
        <div class="footer-content">
            <div class="footer-info">
                <a href="index.html" class="footer-logo">Karina<span>.</span>Thapa</a>
                <p class="footer-text">IT Student specialized in System Administration, Server Management, and Linux. Building strong IT foundations.</p>
            </div>
            <div class="footer-links">
                <h4>Quick Links</h4>
                <ul>
                    <li><a href="index.html">Home</a></li>
                    <li><a href="about.html">About</a></li>
                    <li><a href="skills.html">Skills</a></li>
                    <li><a href="projects.html">Projects</a></li>
                </ul>
            </div>
            <div class="footer-links">
                <h4>Connect</h4>
                <ul>
                    <li><a href="mailto:karina@example.com">Email Me</a></li>
                    <li><a href="https://linkedin.com" target="_blank">LinkedIn</a></li>
                    <li><a href="https://github.com" target="_blank">GitHub</a></li>
                </ul>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; ${new Date().getFullYear()} Karina Thapa. All rights reserved. | Built For Cloudflare Pages</p>
        </div>
    `;
    document.body.appendChild(footer);
}

function setActiveLink() {
    const currentLocation = window.location.pathname.split('/').pop() || 'index.html';
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        if (link.getAttribute('href') === currentLocation) {
            link.style.color = 'var(--primary-blue)';
            link.style.borderBottom = '2px solid var(--primary-red)';
        }
    });
}
