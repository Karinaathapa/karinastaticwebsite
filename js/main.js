// Performance optimized script loading
window.addEventListener('load', () => {
    console.log('Static site loaded successfully on Cloudflare Pages');
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Simple contact form validation
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Wait! This is a static site without a backend. For emails, you may want to use a service like Formspree or Netlify/Cloudflare Forms.');
        });
    }
});
