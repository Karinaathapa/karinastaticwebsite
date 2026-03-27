document.addEventListener('DOMContentLoaded', () => {
  const navbarHtml = `
    <nav>
      <div class="logo">
        <a href="index.html">SYSTEL<span>.</span></a>
      </div>
      <ul class="nav-links">
        <li><a href="index.html">Home</a></li>
        <li><a href="about.html">About</a></li>
        <li><a href="skills.html">Expertise</a></li>
        <li><a href="contact.html" class="btn btn-outline" style="padding: 8px 24px;">Let's Talk</a></li>
      </ul>
      <div class="menu-btn" style="display: none;">
        <i class="fas fa-bars"></i>
      </div>
    </nav>
  `;

  const footerHtml = `
    <footer>
      <div class="logo" style="margin-bottom: 2rem; display: block;">
        <a href="index.html" style="color: white; font-size: 2rem;">SYSTEL<span>.</span></a>
      </div>
      <p style="max-width: 400px; margin: 0 auto; color: #999;">Empowering IT infrastructure with precision, security, and world-class management across Linux and Microsoft ecosystems.</p>
      <ul class="footer-links" style="padding-left: 0;">
        <li><a href="index.html">Home</a></li>
        <li><a href="about.html">About</a></li>
        <li><a href="skills.html">Skills</a></li>
        <li><a href="contact.html">Contact</a></li>
      </ul>
      <div class="socials" style="margin: 2rem 0; font-size: 1.5rem; display: flex; justify-content: center; gap: 1.5rem;">
        <a href="#"><i class="fab fa-linkedin"></i></a>
        <a href="#"><i class="fab fa-github"></i></a>
        <a href="#"><i class="fab fa-twitter"></i></a>
      </div>
      <p style="color: #666; font-size: 0.9rem;">&copy; 2026 SysTel IT Student Portfolio. Built for Cloudflare Pages.</p>
    </footer>
  `;

  const navbarPlaceholder = document.getElementById('navbar-placeholder');
  const footerPlaceholder = document.getElementById('footer-placeholder');

  if (navbarPlaceholder) {
    navbarPlaceholder.innerHTML = navbarHtml;
  }

  if (footerPlaceholder) {
    footerPlaceholder.innerHTML = footerHtml;
  }
});
