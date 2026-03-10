
// BASIC INTERACTION


const navbar = $('.navbar');

$(window).scroll(function() {
    const links = $('.navbar .nav-link');
    const brand = $('.navbar-brand');
    // On vérifie si le mode sombre est actuellement activé
    const isDarkMode = $('body').hasClass('dark-mode'); 
    
    if ($(window).scrollTop() > 50) {
        // Navbar scrollee (fond blanc ou fond noir selon le mode)
        navbar.css({
            'background-color': isDarkMode ? '#1a1a1a' : 'white',
            'padding-top': '10px',
            'padding-bottom': '10px',
            'box-shadow': '0 4px 20px rgba(0,0,0,0.05)'
        });
        
        links.each(function() {
            // Si mode sombre -> texte blanc, Sinon -> texte noir
            $(this).attr('style', isDarkMode ? 'color: rgba(255, 255, 255, 0.9) !important;' : 'color: #1a1a1a !important;');
        });
        
        brand.css('color', isDarkMode ? '#c88a42' : '#1a1a1a');
        
    } else {
        // Navbar transparente tout en haut
        navbar.css({
            'background-color': 'transparent',
            'padding-top': '20px',
            'padding-bottom': '20px',
            'box-shadow': 'none'
        });
        
        links.each(function() {
            $(this).attr('style', 'color: rgba(255, 255, 255, 0.9) !important;');
        });
        
        brand.css('color', '');
    }
});

// Add badge dynamically to hero title
$('.hero-section h1 .text-gold-gradient').after(' <span class="badge bg-danger ms-2">NEW!</span>');

// Hide/Show section with button
$('#activites').before('<div class="text-center my-3"><button id="toggleActivites" class="btn btn-gold">Masquer/Afficher Activités</button></div>');

$('#toggleActivites').click(function() {
    $('#activites').slideToggle(500);
    const newText = $('#activites').is(':visible') ? 'Masquer Activités' : 'Afficher Activités';
    $(this).text(newText);
});

// Back to Top button (flèche centrée avec flexbox)
$('body').append('<button id="backToTop" class="btn btn-gold" style="position: fixed; bottom: 30px; right: 30px; display: none; z-index: 9999; border-radius: 50%; width: 50px; height: 50px; padding: 0; align-items: center; justify-content: center;"><i class="fas fa-arrow-up"></i></button>');

$(window).scroll(function() {
    if ($(window).scrollTop() > 300) {
        $('#backToTop').css('display', 'flex').hide().fadeIn();
    } else {
        $('#backToTop').fadeOut();
    }
});

$('#backToTop').click(function() {
    $('html, body').animate({ scrollTop: 0 }, 600);
});



// DOM MANIPULATION (4/4)


// Dynamically add new activity card
const newActivity = `
    <div class="col-md-6 new-activity">
        <div class="card-clean p-4 h-100">
            <div class="icon-box-soft mb-4">
                <i class="fas fa-trophy"></i>
            </div>
            <h3 class="font-serif h4 mb-3">Compétitions Nationales</h3>
            <p class="text-muted">Participez aux tournois de débat les plus prestigieux du pays et représentez l'INPT avec fierté.</p>
        </div>
    </div>
`;
$('#activites .row').append(newActivity);

// Remove team member card (except leader)
$('#equipe .card-clean').each(function() {
    const memberName = $(this).find('h3').text().trim();
    if (memberName !== 'Fahd Masroubi') {
        $(this).append('<button class="btn btn-danger btn-sm mt-3 delete-member">Supprimer</button>');
    }
});

$(document).on('click', '.delete-member', function() {
    if (confirm('Voulez-vous vraiment supprimer ce membre ?')) {
        $(this).closest('.col-md-6, .col-lg-5').fadeOut(500, function() {
            $(this).remove();
        });
    }
});

//  Change all section titles' colors
$('section h2').css('color', '#8c2f39');

// Append "New" badge to first competition only
$('#competitions .col-lg-4:first .card-clean h3').append(' <span class="badge bg-success ms-2">NEW</span>');



// EVENTS (5/5)


// Add hover animation to all cards
$('.card-clean').hover(
    function() {
        $(this).css({
            'transform': 'translateY(-10px)',
            'transition': 'all 0.3s ease'
        });
    },
    function() {
        $(this).css('transform', 'translateY(0)');
    }
);

// Display alert when team member clicked
$('#equipe .card-clean').click(function() {
    const name = $(this).find('h3').text();
    const role = $(this).find('.text-muted').first().text();
    alert(`Membre : ${name}\nRôle : ${role}`);
});

// Double-click event to enlarge card
$('.card-clean').dblclick(function() {
    $(this).toggleClass('enlarged');
});

$('<style>.enlarged { transform: scale(1.1) !important; z-index: 100; transition: all 0.3s; }</style>').appendTo('head');

// Show tooltip on social icons
$('.social-icon').each(function() {
    const iconClass = $(this).find('i').attr('class');
    let platform = 'Réseau social';
    
    if (iconClass.includes('instagram')) platform = 'Instagram';
    else if (iconClass.includes('facebook')) platform = 'Facebook';
    else if (iconClass.includes('linkedin')) platform = 'LinkedIn';
    
    $(this).attr('title', `Suivez-nous sur ${platform}`);
    
    $(this).hover(
        function(e) {
            const tooltip = $(`<div class="custom-tooltip">${platform}</div>`);
            $('body').append(tooltip);
            
            tooltip.css({
                position: 'absolute',
                top: e.pageY - 40,
                left: e.pageX - 50,
                background: '#8c2f39',
                color: 'white',
                padding: '8px 15px',
                borderRadius: '5px',
                fontSize: '14px',
                zIndex: 10000,
                whiteSpace: 'nowrap'
            }).fadeIn(200);
        },
        function() {
            $('.custom-tooltip').fadeOut(200, function() {
                $(this).remove();
            });
        }
    );
});

// Keyboard event - Press 'D' for dark mode
$(document).keydown(function(e) {
    if (e.key === 'd' || e.key === 'D') {
        $('#darkModeToggle').click();
    }
});



// 4. ANIMATIONS (5/5)


// Make sections fade in when entering viewport
$(window).scroll(function() {
    $('section').each(function() {
        const sectionTop = $(this).offset().top;
        const windowBottom = $(window).scrollTop() + $(window).height();
        
        if (windowBottom > sectionTop + 100) {
            $(this).css({
                'opacity': '1',
                'transform': 'translateY(0)',
                'transition': 'all 0.8s ease'
            });
        }
    });
});

$('section').css({
    'opacity': '0',
    'transform': 'translateY(50px)'
});

// Create sliding announcement banner
const announcementBanner = $(`
    <div id="announcementBanner" style="position: fixed; top: -100px; left: 0; width: 100%; background: linear-gradient(90deg, #8c2f39 0%, #c88a42 100%); color: white; padding: 15px; text-align: center; z-index: 10000; box-shadow: 0 4px 10px rgba(0,0,0,0.2); transition: top 0.5s;">
        <strong>🎉 Nouvelle compétition à venir ! Inscrivez-vous maintenant !</strong>
        <button id="closeAnnouncement" style="background: none; border: none; color: white; margin-left: 20px; cursor: pointer; font-size: 18px;">✕</button>
    </div>
`);

$('body').prepend(announcementBanner);

setTimeout(function() {
    $('#announcementBanner').css('top', '0');
}, 2000);

$(document).on('click', '#closeAnnouncement', function() {
    $('#announcementBanner').animate({ top: '-100px' }, 500);
});

// Animate hero text on page load
$('.hero-section h1').hide().fadeIn(2000);
$('.hero-section p').hide().delay(500).fadeIn(1500);
$('.hero-section button').hide().delay(1000).fadeIn(1000);

// Make cards bounce slightly on hover
$('.card-clean').on('mouseenter', function() {
    $(this).animate({ top: '-5px' }, 100).animate({ top: '5px' }, 100).animate({ top: '0' }, 100);
});

$('.card-clean').css('position', 'relative');

// Create progress bar that fills while scrolling
const scrollProgress = $('<div id="scrollProgress" style="position: fixed; top: 0; left: 0; height: 4px; background: linear-gradient(90deg, #8c2f39 0%, #c88a42 100%); z-index: 10001; width: 0%; transition: width 0.1s;"></div>');
$('body').prepend(scrollProgress);

$(window).scroll(function() {
    const scrollPercent = ($(window).scrollTop() / ($(document).height() - $(window).height())) * 100;
    $('#scrollProgress').css('width', scrollPercent + '%');
});



// 5. TRAVERSING (5/5)


// Highlight clicked member, remove from siblings
$('#equipe .card-clean').click(function() {
    $('#equipe .card-clean').removeClass('highlighted');
    $(this).addClass('highlighted');
});

$('<style>.highlighted { border: 3px solid #8c2f39 !important; box-shadow: 0 0 20px rgba(140, 47, 57, 0.5) !important; }</style>').appendTo('head');

// Select first and last activity cards and style differently
$('#activites .col-md-6:first .card-clean').css('border-left', '5px solid #8c2f39');
$('#activites .col-md-6:last .card-clean').css('border-right', '5px solid #c88a42');

// Find specific element using .find() and modify it
$('#activites .card-clean').each(function() {
    $(this).find('h3').css({
        'color': '#8c2f39',
        'font-weight': 'bold'
    });
});

// Use .parent() to change card background when button clicked
$('.btn-gold').click(function() {
    $(this).parent().css({
        'background-color': '#f5e6e8',
        'transition': 'background-color 0.5s'
    });
    
    setTimeout(() => {
        $(this).parent().css('background-color', '');
    }, 2000);
});

// Count cards and display number dynamically
const cardCount = $('.card-clean').length;
$('body').append(`
    <div id="cardCounter" style="position: fixed; bottom: 100px; right: 30px; background: #8c2f39; color: white; padding: 15px; border-radius: 50%; z-index: 9999; font-weight: bold; font-size: 18px; box-shadow: 0 4px 15px rgba(0,0,0,0.3); text-align: center; min-width: 50px;">
        ${cardCount}
    </div>
`);



// CHAINING PRACTICE (3/3)


// Hide, change color, fade in with chaining
$('.text-accent').hide().css('color', '#c88a42').fadeIn(1000);

// Animate and style card with chaining
$('#activites .card-clean:first')
    .css('background', 'linear-gradient(135deg, #f5e6e8 0%, #fff 100%)')
    .animate({ marginTop: '20px' }, 500)
    .animate({ marginTop: '0px' }, 500);

// Apply multiple CSS changes with chaining
$('.card-clean')
    .css({
        'border-radius': '20px',
        'transition': 'all 0.3s ease',
        'cursor': 'pointer'
    })
    .addClass('shadow-sm');



// ADVANCED EFFECTS (5/5)


// Background image slider for hero section
const heroImages = [
    'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.8)), url(../images/micro.jpeg)',
    'linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.8)), url(../images/debate.jpeg)'
];

let currentImageIndex = 0;

setInterval(function() {
    currentImageIndex = (currentImageIndex + 1) % heroImages.length;
    $('.hero-section').css({
        'background-image': heroImages[currentImageIndex],
        'transition': 'background-image 1.5s ease-in-out'
    });
}, 6000);

// Implement parallax scrolling effect
$(window).scroll(function() {
    const scrolled = $(window).scrollTop();
    $('.hero-section').css('background-position-y', -(scrolled * 0.5) + 'px');
});

// Build typing animation for hero title
const heroTitle = $('.hero-section h1');
const originalText = heroTitle.html();
const textToType = "Bienvenue au Club GDI";
let charIndex = 0;

heroTitle.data('original-html', originalText);

function typeWriter() {
    if (charIndex < textToType.length) {
        heroTitle.text(heroTitle.text() + textToType.charAt(charIndex));
        charIndex++;
        setTimeout(typeWriter, 100);
    } else {
        setTimeout(() => {
            heroTitle.html(heroTitle.data('original-html'));
        }, 2000);
    }
}

setTimeout(() => {
    heroTitle.text('');
    typeWriter();
}, 3000);

// Create modal popup after 10 seconds
setTimeout(function() {
    if ($('#modalFormulaire').length) {
        const modal = new bootstrap.Modal(document.getElementById('modalFormulaire'));
        modal.show();
    }
}, 10000);




// SMART LOGIC (2/2)


// Prevent scrolling and show lock overlay after 300px
let scrollLockActivated = false;

$(window).scroll(function() {
    if ($(window).scrollTop() > 300 && !scrollLockActivated) {
        scrollLockActivated = true;
        
        const lockOverlay = $(`
            <div id="lockOverlay" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.95); z-index: 99999; display: flex; align-items: center; justify-content: center; flex-direction: column;">
                <div style="text-align: center; color: white;">
                    <i class="fas fa-lock" style="font-size: 60px; margin-bottom: 20px; color: #c88a42;"></i>
                    <h2 style="font-family: 'Playfair Display', serif; margin-bottom: 15px;">🔒 Contenu Verrouillé</h2>
                    <p style="font-size: 18px; margin-bottom: 30px;">Rejoignez le club Great Debaters pour continuer la lecture</p>
                    <button id="unlockBtn" class="btn btn-gold" style="padding: 12px 30px; font-size: 16px;">
                        <i class="fas fa-unlock me-2"></i> Déverrouiller
                    </button>
                </div>
            </div>
        `);
        
        $('body').append(lockOverlay);
        document.body.style.overflow = 'hidden';
        
        $(document).on('click', '#unlockBtn', function() {
            $('#lockOverlay').fadeOut(500, function() {
                $(this).remove();
            });
            document.body.style.overflow = '';
            document.documentElement.style.overflow = '';
        });
    }
});

// Implement dark mode toggle
const darkModeToggle = $(`
    <button id="darkModeToggle" style="position: fixed; top: 100px; right: 30px; z-index: 9999; background: #333; color: white; border: none; padding: 12px 15px; border-radius: 50%; cursor: pointer; box-shadow: 0 4px 15px rgba(0,0,0,0.3); font-size: 20px; transition: all 0.3s;">
        <i class="fas fa-moon"></i>
    </button>
`);

$('body').append(darkModeToggle);

$('#darkModeToggle').click(function() {
    $('body').toggleClass('dark-mode');
    $('section').toggleClass('dark-section');
    $('.navbar').toggleClass('navbar-dark-mode');
    $('.card-clean').toggleClass('card-dark');
    
    if ($('body').hasClass('dark-mode')) {
        // Mode sombre activé
        $('.navbar').css('background-color', '#1a1a1a');
        $('.navbar .nav-link').attr('style', 'color: rgba(255, 255, 255, 0.9) !important;');
        $('.navbar-brand').css('color', '#c88a42');
        $(this).html('<i class="fas fa-sun"></i>').css('background', '#f39c12');
    } else {
        // Mode normal
        if ($(window).scrollTop() < 50) {
            $('.navbar').css('background-color', 'transparent');
            $('.navbar .nav-link').attr('style', 'color: rgba(255, 255, 255, 0.9) !important;');
        } else {
            $('.navbar').css('background-color', 'white');
            $('.navbar .nav-link').attr('style', 'color: #1a1a1a !important;');
        }
        $('.navbar-brand').css('color', '');
        $(this).html('<i class="fas fa-moon"></i>').css('background', '#333');
    }
});

// CSS pour le dark mode
$(`<style>
    .dark-mode { 
        background-color: #1a1a1a !important; 
    }
    
    .dark-section { 
        background-color: #2a2a2a !important; 
        color: white !important; 
    }
    
    .dark-section h1,
    .dark-section h2,
    .dark-section h3,
    .dark-section h4,
    .dark-section h5,
    .dark-section h6 {
        color: white !important;
    }
    
    .dark-section p,
    .dark-section li,
    .dark-section span {
        color: #e0e0e0 !important;
    }
    
    .dark-section .text-muted {
        color: #ccc !important;
    }
    
    .dark-section .text-accent {
        color: #c88a42 !important;
    }
    
    .navbar-dark-mode { 
        background-color: #1a1a1a !important; 
    }
    
    .navbar-dark-mode .nav-link {
        color: rgba(255, 255, 255, 0.9) !important;
    }
    
    .navbar-dark-mode .navbar-brand {
        color: #c88a42 !important;
    }
    
    .card-dark, 
    .dark-section .card-clean { 
        background-color: #333 !important; 
        background-image: none !important; 
        border: 1px solid #444 !important;
    }
    
    .card-dark h3,
    .card-dark h4,
    .card-dark p, 
    .dark-section .card-clean h3,
    .dark-section .card-clean h4,
    .dark-section .card-clean p {
        color: white !important;
    }
    
    .card-dark .text-muted,
    .dark-section .card-clean .text-muted { 
        color: #ccc !important; 
    }
    
    .footer-dark.dark-section {
        background-color: #000 !important;
    }
    
    .dark-section .icon-square,
    .dark-section .icon-box-soft {
        opacity: 0.95;
    }


    /* Correction pour les badges "Passé" en mode sombre */
    .card-dark .badge-past,
    .dark-section .badge-past {
        background-color: #495057 !important; /* Un gris foncé élégant */
        color: #ffffff !important; /* Texte bien blanc */
        border: 1px solid #6c757d !important; /* Petite bordure pour le style */
    }

    /* Au cas où tu aurais utilisé la classe Bootstrap bg-light au lieu de badge-past */
    .card-dark .bg-light,
    .dark-section .bg-light {
        background-color: #495057 !important;
        color: #ffffff !important;
    }


</style>`).appendTo('head');

// CONTACT FORM HANDLING

const contactForm = $('#contactForm');

if (contactForm.length) {
    contactForm.submit(function(event) {
        event.preventDefault();
        
        const btnSubmit = contactForm.find('button[type="submit"]');
        const originalText = btnSubmit.html();

        btnSubmit.html('<i class="fas fa-spinner fa-spin"></i> Envoi en cours...');
        btnSubmit.prop('disabled', true);

        setTimeout(() => {
            btnSubmit.html('<i class="fas fa-check"></i> Message envoyé !');
            btnSubmit.removeClass('btn-gold').addClass('btn-success');
            
            setTimeout(() => {
                contactForm[0].reset();
                btnSubmit.html(originalText);
                btnSubmit.addClass('btn-gold').removeClass('btn-success');
                btnSubmit.prop('disabled', false);
            }, 2000);
        }, 1500);
    });
}