/* ═══════════════════════════════════════════════════════════════
   CV INTERACTIF — ALEX DUPONT
   script.js — jQuery + Vanilla JS
   ═══════════════════════════════════════════════════════════════ */

$(function () {

  /* ══════════════════════════════════════════════════════
     1. LOADER
  ══════════════════════════════════════════════════════ */
  const loaderTexts = ['Initializing...', 'Loading assets...', 'Almost ready...', 'Welcome !'];
  let ltIndex = 0;
  const loaderInterval = setInterval(() => {
    ltIndex = (ltIndex + 1) % loaderTexts.length;
    $('#loaderText').fadeOut(200, function () {
      $(this).text(loaderTexts[ltIndex]).fadeIn(200);
    });
  }, 350);

  // Masquer le loader après 1.5s
  setTimeout(() => {
    clearInterval(loaderInterval);
    $('#loader').addClass('hidden');
    // Lancer le typewriter après le loader
    startTypewriter();
    // Déclencher les compteurs stat si hero visible
    animateCounters();
  }, 1500);


  /* ══════════════════════════════════════════════════════
     2. CURSOR PERSONNALISÉ
  ══════════════════════════════════════════════════════ */
  const $dot  = $('#cursorDot');
  const $ring = $('#cursorRing');
  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;

  $(document).on('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    $dot.css({ left: mouseX, top: mouseY });
  });

  // Ring avec lag (requestAnimationFrame)
  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    $ring.css({ left: ringX, top: ringY });
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Effet hover sur éléments interactifs
  $('a, button, .tag, .stat-card, .project-card, .timeline-item, .accordion-header, .filter-btn, .contact-chip, .cert-badge').on('mouseenter', () => {
    $ring.addClass('hovered');
  }).on('mouseleave', () => {
    $ring.removeClass('hovered');
  });

  // Masquer le cursor si souris quitte la fenêtre
  $(document).on('mouseleave', () => {
    $dot.css('opacity', 0);
    $ring.css('opacity', 0);
  }).on('mouseenter', () => {
    $dot.css('opacity', 1);
    $ring.css('opacity', 0.5);
  });


  /* ══════════════════════════════════════════════════════
     3. NAVBAR — scroll + active link
  ══════════════════════════════════════════════════════ */
  const $navbar = $('#navbar');
  const sections = $('section[id], header[id]');

  $(window).on('scroll.navbar', () => {
    // Fond navbar au scroll
    if ($(window).scrollTop() > 50) {
      $navbar.addClass('scrolled');
    } else {
      $navbar.removeClass('scrolled');
    }

    // Active link en fonction de la section visible
    let current = '';
    sections.each(function () {
      const sectionTop = $(this).offset().top - 120;
      if ($(window).scrollTop() >= sectionTop) {
        current = $(this).attr('id');
      }
    });
    $('.nav-link').removeClass('active');
    if (current) {
      $(`.nav-link[href="#${current}"]`).addClass('active');
    }
  });

  // Smooth scroll pour nav links
  $('.nav-link, .nav-mobile-menu a').on('click', function (e) {
    const href = $(this).attr('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const target = $(href);
      if (target.length) {
        $('html, body').animate({ scrollTop: target.offset().top - 70 }, 700, 'swing');
        // Fermer le menu mobile si ouvert
        closeMobileMenu();
      }
    }
  });


  /* ══════════════════════════════════════════════════════
     4. MENU HAMBURGER (mobile)
  ══════════════════════════════════════════════════════ */
  // Créer le menu mobile dynamiquement
  const $mobileMenu = $('<div class="nav-mobile-menu"></div>');
  $('.nav-links .nav-link').each(function () {
    $mobileMenu.append(
      $('<a>').attr('href', $(this).attr('href')).text($(this).text())
    );
  });
  $('body').append($mobileMenu);

  const $hamburger = $('#hamburger');

  $hamburger.on('click', () => {
    if ($mobileMenu.hasClass('open')) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  function openMobileMenu() {
    $mobileMenu.addClass('open');
    // Animer les 3 barres → X
    $hamburger.children('span').eq(0).css({ transform: 'rotate(45deg) translate(5px, 5px)' });
    $hamburger.children('span').eq(1).css({ opacity: 0, transform: 'scaleX(0)' });
    $hamburger.children('span').eq(2).css({ transform: 'rotate(-45deg) translate(5px, -5px)' });
  }

  function closeMobileMenu() {
    $mobileMenu.removeClass('open');
    $hamburger.children('span').css({ transform: '', opacity: '' });
  }

  // Fermer si clic en dehors
  $(document).on('click', (e) => {
    if (!$(e.target).closest('#navbar, .nav-mobile-menu').length) {
      closeMobileMenu();
    }
  });


  /* ══════════════════════════════════════════════════════
     5. TYPEWRITER HERO
  ══════════════════════════════════════════════════════ */
  const titles = [
    'Développeur Web',
    'Étudiante L2 Informatique',
    'Full-Stack Enthusiast',
  ];
  let titleIndex = 0;
  let charIndex  = 0;
  let isDeleting = false;
  let typeTimeout;

  function startTypewriter() {
    function type() {
      const current = titles[titleIndex];
      const $el = $('#typedTitle');

      if (isDeleting) {
        charIndex--;
        $el.text(current.substring(0, charIndex));
      } else {
        charIndex++;
        $el.text(current.substring(0, charIndex));
      }

      let delay = isDeleting ? 60 : 100;

      if (!isDeleting && charIndex === current.length) {
        delay = 2000; // Pause à la fin du mot
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        delay = 400;
      }

      typeTimeout = setTimeout(type, delay);
    }
    type();
  }


  /* ══════════════════════════════════════════════════════
     6. SCROLL REVEAL (IntersectionObserver)
  ══════════════════════════════════════════════════════ */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        $(entry.target).addClass('visible');
        // Animer skill bars si dans section compétences
        if ($(entry.target).attr('id') === 'skills') {
          animateSkillBars();
          // MODIFICATION : déclencher les hexagones
          animateHexSkills();
        }
        // Animer les compteurs si about
        if ($(entry.target).attr('id') === 'about') {
          animateCounters();
        }
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  $('.reveal-section').each(function () {
    revealObserver.observe(this);
  });


  /* ══════════════════════════════════════════════════════
     7. TIMELINE — animation entrée décalée
  ══════════════════════════════════════════════════════ */
  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const $item = $(entry.target);
        const delay = parseInt($item.data('index') || 0) * 120;
        setTimeout(() => $item.addClass('visible'), delay);
        timelineObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  $('.timeline-item').each(function () {
    timelineObserver.observe(this);
  });


  /* ══════════════════════════════════════════════════════
     8. SKILL BARS — animation largeur (gardé pour compatibilité)
  ══════════════════════════════════════════════════════ */
  let skillsAnimated = false;

  function animateSkillBars() {
    if (skillsAnimated) return;
    skillsAnimated = true;
    $('.skill-fill').each(function (i) {
      const $bar = $(this);
      const width = $bar.data('width') + '%';
      setTimeout(() => {
        $bar.css('width', width);
      }, i * 150);
    });
  }

  /* ══════════════════════════════════════════════════════
     MODIFICATION : ANIMATION HEXAGONES
  ══════════════════════════════════════════════════════ */
  let hexAnimated = false;

  function animateHexSkills() {
    if (hexAnimated) return;
    hexAnimated = true;

    // Entrée des hex-item avec décalage
    $('.hex-item').each(function (i) {
      const $item = $(this);
      $item.css({
        opacity: 0,
        transform: 'translateY(30px) scale(0.8)'
      });
      setTimeout(() => {
        $item.css({
          transition: 'opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1)',
          opacity: 1,
          transform: 'translateY(0) scale(1)'
        });
        // Remplissage hexagonal après l'entrée
        setTimeout(() => {
          $item.find('.hex-fill').addClass('animated');
        }, 300);
      }, i * 130 + 400);
    });

    // Entrée orbitale : les anneaux apparaissent progressivement
    $('.orbit').each(function (i) {
      const $o = $(this);
      $o.css('opacity', 0);
      setTimeout(() => {
        $o.animate({ opacity: 1 }, 500);
      }, i * 180 + 200);
    });

    // Centre pulsant pop-in
    $('.orbit-center').css({
      transform: 'translate(-50%,-50%) scale(0)',
      opacity: 0
    }).delay(100).queue(function(next) {
      $(this).css({
        transition: 'all 0.6s cubic-bezier(0.34,1.56,0.64,1)',
        transform: 'translate(-50%,-50%) scale(1)',
        opacity: 1
      });
      next();
    });
  }


  /* ══════════════════════════════════════════════════════
     9. COMPTEURS STATISTIQUES (about)
  ══════════════════════════════════════════════════════ */
  let countersAnimated = false;

  function animateCounters() {
    if (countersAnimated) return;
    countersAnimated = true;
    $('.stat-number').each(function () {
      const $el    = $(this);
      const target = parseInt($el.data('target'));
      const duration = 1200;
      const step   = duration / target;
      let current  = 0;

      const counter = setInterval(() => {
        current++;
        $el.text(current);
        if (current >= target) {
          $el.text(target);
          clearInterval(counter);
        }
      }, step);
    });
  }


  /* ══════════════════════════════════════════════════════
     10. ACCORDION jQuery (formation)
  ══════════════════════════════════════════════════════ */
  $('.accordion-header').on('click', function () {
    const $item = $(this).closest('.accordion-item');
    const $body = $item.find('.accordion-body');
    const isOpen = $item.hasClass('open');

    // Fermer tous les items ouverts
    $('.accordion-item.open').each(function () {
      $(this).removeClass('open');
      $(this).find('.accordion-body').slideUp(300);
    });

    // Ouvrir l'item cliqué si fermé
    if (!isOpen) {
      $item.addClass('open');
      $body.slideDown(350);
    }
  });


  /* ══════════════════════════════════════════════════════
     11. FILTER PROJETS jQuery
  ══════════════════════════════════════════════════════ */
  $('#filterTabs').on('click', '.filter-btn', function () {
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');

    const filter = $(this).data('filter');

    // On utilise un polling léger pour attendre que React monte le DOM
    function applyFilter() {
      const $cards = $('#projectsGrid .project-card');
      if ($cards.length === 0) {
        setTimeout(applyFilter, 100);
        return;
      }

      $cards.each(function () {
        const category = $(this).data('category');
        if (filter === 'all' || category === filter) {
          $(this).stop(true).animate({ opacity: 1 }, 300).css('pointer-events', '');
          $(this).css({ display: 'flex', transform: '' });
        } else {
          $(this).stop(true).animate({ opacity: 0 }, 300, function () {
            $(this).css({ display: 'none' });
          });
        }
      });
    }
    applyFilter();
  });


  /* ══════════════════════════════════════════════════════
     12. PARALLAX ORBS hero (mousemove)
  ══════════════════════════════════════════════════════ */
  $('#hero').on('mousemove', function (e) {
    const $hero = $(this);
    const cx = $hero.width()  / 2;
    const cy = $hero.height() / 2;
    const dx = (e.pageX - $hero.offset().left - cx) / cx;
    const dy = (e.pageY - $hero.offset().top  - cy) / cy;

    $('.hero-orb-1').css('transform', `translate(${dx * 25}px, ${dy * 15}px)`);
    $('.hero-orb-2').css('transform', `translate(${dx * -20}px, ${dy * -12}px)`);
  });


  /* ══════════════════════════════════════════════════════
     13. PROFILE IMAGE — tilt 3D (data-tilt)
  ══════════════════════════════════════════════════════ */
  $('[data-tilt]').on('mousemove', function (e) {
    const $el   = $(this);
    const rect  = this.getBoundingClientRect();
    const x     = e.clientX - rect.left;
    const y     = e.clientY - rect.top;
    const cx    = rect.width  / 2;
    const cy    = rect.height / 2;
    const rotY  = ((x - cx) / cx) * 12;
    const rotX  = ((cy - y) / cy) * 12;
    $el.css({
      transform: `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.04)`,
      transition: 'transform 0.1s ease'
    });
  }).on('mouseleave', function () {
    $(this).css({
      transform: 'perspective(600px) rotateX(0) rotateY(0) scale(1)',
      transition: 'transform 0.5s ease'
    });
  });


  /* ══════════════════════════════════════════════════════
     14. BACK TO TOP — touche clavier & scroll to top
  ══════════════════════════════════════════════════════ */
  // Raccourci clavier : Home → retour en haut
  $(document).on('keydown', (e) => {
    if (e.key === 'Home') {
      e.preventDefault();
      $('html, body').animate({ scrollTop: 0 }, 600);
    }
  });


  /* ══════════════════════════════════════════════════════
     15. HIGHLIGHT DE SECTION AU SCROLL (section-label)
  ══════════════════════════════════════════════════════ */
  // Petit effet de pulse sur la section-label quand elle devient visible
  const labelObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        $(entry.target).find('.section-label').css({
          opacity: 0,
          transform: 'translateX(-20px)'
        }).animate({ opacity: 1 }, {
          duration: 600,
          step: function (now) {
            const tx = -20 * (1 - now);
            $(this).css('transform', `translateX(${tx}px)`);
          }
        });
        labelObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  $('.section').each(function () {
    labelObserver.observe(this);
  });

  /* ══════════════════════════════════════════════════════
     15b. CONTACT ITEMS — apparition séquentielle au scroll
  ══════════════════════════════════════════════════════ */
  const contactObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Animer les items de contact en séquence
        $(entry.target).find('.contact-item').each(function (i) {
          const $item = $(this);
          $item.css({ opacity: 0, transform: 'translateX(-30px)' });
          setTimeout(() => {
            $item.css({ transition: 'all 0.6s cubic-bezier(0.16,1,0.3,1)', opacity: 1, transform: 'translateX(0)' });
          }, i * 150 + 200);
        });
        // Animer le badge de disponibilité
        setTimeout(() => {
          $('.contact-availability').css({ transition: 'all 0.5s ease', opacity: 1, transform: 'translateY(0)' });
        }, 100);
        // Animer le badge réponse
        setTimeout(() => {
          $('.contact-response-badge').css({ transition: 'all 0.5s ease', opacity: 1 });
        }, 700);
        contactObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  if ($('#contact').length) {
    contactObserver.observe(document.getElementById('contact'));
  }


  /* ══════════════════════════════════════════════════════
     16. ACTIVE NAV AU CHARGEMENT (hash URL)
  ══════════════════════════════════════════════════════ */
  if (window.location.hash) {
    const $target = $(window.location.hash);
    if ($target.length) {
      setTimeout(() => {
        $('html, body').animate({ scrollTop: $target.offset().top - 70 }, 600);
      }, 1600); // Après loader
    }
  }


  /* ══════════════════════════════════════════════════════
     17. EASTER EGG — Konami Code
  ══════════════════════════════════════════════════════ */
  const konami = [38,38,40,40,37,39,37,39,66,65];
  let konamiIdx = 0;

  $(document).on('keydown', (e) => {
    if (e.keyCode === konami[konamiIdx]) {
      konamiIdx++;
      if (konamiIdx === konami.length) {
        konamiIdx = 0;
        showEasterEgg();
      }
    } else {
      konamiIdx = 0;
    }
  });

  function showEasterEgg() {
    const $egg = $('<div>').css({
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.92)',
      zIndex: 99999,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '1rem',
      fontFamily: 'JetBrains Mono, monospace',
      color: '#ff6a00',
      cursor: 'pointer',
      fontSize: '1.2rem',
      textAlign: 'center',
      padding: '2rem'
    }).html(`
      <div style="font-size:4rem">🎮</div>
      <div style="font-size:2rem;font-family:'Bebas Neue',sans-serif;letter-spacing:3px">KONAMI CODE ACTIVÉ</div>
      <div style="color:#888;font-size:0.85rem">Tu connais tes classiques… respect 🤜🤛</div>
      <div style="color:#555;font-size:0.75rem;margin-top:1rem">Clic pour fermer</div>
    `).on('click', function () { $(this).remove(); });
    $('body').append($egg);
    $egg.hide().fadeIn(400);
  }


  /* ══════════════════════════════════════════════════════
     18. FOOTER — année dynamique
  ══════════════════════════════════════════════════════ */
  const year = new Date().getFullYear();
  $('.footer-copy').html(
    `&copy; ${year} 2026 Tout droits reservé &amp; développé par H-L
        <span class="accent"></span>  &amp;`
  );

}); // END $(function)
