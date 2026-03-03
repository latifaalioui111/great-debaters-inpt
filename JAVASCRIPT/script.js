document.addEventListener("DOMContentLoaded", function() {

    // ==========================================
    // 1. NAVBAR DYNAMIQUE
    // ==========================================
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', function() {
        const links = document.querySelectorAll('.navbar .nav-link');
        
        if (window.scrollY > 50) {
            // === BARRE BLANCHE + TEXTE NOIR ===
            navbar.style.backgroundColor = 'white';
            navbar.style.paddingTop = '10px';
            navbar.style.paddingBottom = '10px';
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.05)';
            
            // Change TOUS les liens en NOIR
            links.forEach(link => {
                link.style.setProperty('color', '#1a1a1a', 'important');
            });
            
        } else {
            // === TRANSPARENT ===
            navbar.style.backgroundColor = 'transparent';
            navbar.style.paddingTop = '20px';
            navbar.style.paddingBottom = '20px';
            navbar.style.boxShadow = 'none';
            
            
            links.forEach(link => {
                link.style.setProperty('color', 'rgba(255, 255, 255, 0.9)', 'important');
            });
        }
    });

    // ==========================================
    // 2. ANIMATION AU SCROLL
    // ==========================================
    const reveals = document.querySelectorAll('.reveal');

    function revealOnScroll() {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        reveals.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;

            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); 

    // ==========================================
    // 3. GESTION DU FORMULAIRE DE CONTACT
    // ==========================================
    const contactForm = document.querySelector('#contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            const btnSubmit = contactForm.querySelector('button[type="submit"]');
            const originalText = btnSubmit.innerHTML;

            btnSubmit.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
            btnSubmit.disabled = true;

            setTimeout(() => {
                btnSubmit.innerHTML = '<i class="fas fa-check"></i> Message envoyé !';
                btnSubmit.classList.remove('btn-gold');
                btnSubmit.classList.add('btn-success');
                
                setTimeout(() => {
                    contactForm.reset();
                    btnSubmit.innerHTML = originalText;
                    btnSubmit.classList.add('btn-gold');
                    btnSubmit.classList.remove('btn-success');
                    btnSubmit.disabled = false;
                }, 2000);
            }, 1500);
        });
    }
});