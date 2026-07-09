// Sticky Navbar
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
    } else {
        navbar.style.boxShadow = '0 4px 15px rgba(0,0,0,0.05)';
    }
});

// Scroll Animations
const faders = document.querySelectorAll('.fade-in');
const appearOptions = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" };

const appearOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('appear');
        observer.unobserve(entry.target);
    });
}, appearOptions);

faders.forEach(fader => { appearOnScroll.observe(fader); });

// Form submission to WhatsApp
const contactForm = document.getElementById('contactForm');
if(contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('fullName').value.trim();
        const mobile = document.getElementById('mobile').value.trim();
        const from = document.getElementById('shiftFrom').value.trim();
        const to = document.getElementById('shiftTo').value.trim();
        const date = document.getElementById('shiftDate').value.trim(); // Fetches Shifting Date
        const errorText = document.getElementById('form-error');

        // Check if all fields (including the new date field) are filled out
        if (!name || !mobile || !from || !to || !date) {
            errorText.style.display = 'block';
            return;
        }
        
        errorText.style.display = 'none';
        
        // PackMate specific WhatsApp logic including Shifting Date
        const phone = "918449168789"; 
        const text = `Hello PackMate Movers! 🚚\n\nI would like to get a quote.\n*Name:* ${name}\n*Mobile:* ${mobile}\n*Moving From:* ${from}\n*Moving To:* ${to}\n*Shifting Date:* ${date}\n\nPlease contact me.`;
        const waURL = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
        
        window.open(waURL, '_blank');
    });
}