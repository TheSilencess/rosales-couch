/**
 * DAVID ROSALES COACH - LANDING PAGE ENGINE
 * Vanilla JavaScript (Interacciones, Animaciones & CRO Engine)
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ------------------------------------------------------------------------ */
    /* 1. NAVBAR DYNÁMICA & MENU MOBILE                                         */
    /* ------------------------------------------------------------------------ */
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Cambiar el fondo del navbar con Scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Menú hamburguesa para móvil
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Cerrar menú al hacer clic en un enlace
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            if(icon) {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    });

    /* ------------------------------------------------------------------------ */
    /* 2. SCROLL REVEAL ANIMATIONS (Intersection Observer)                       */
    /* ------------------------------------------------------------------------ */
    const revealElements = document.querySelectorAll('.reveal-fade, .reveal-slide-left, .reveal-slide-right, .reveal-card');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Animar una sola vez
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    /* ------------------------------------------------------------------------ */
    /* 3. CONTADORES ANIMADOS                                                   */
    /* ------------------------------------------------------------------------ */
    const counters = document.querySelectorAll('.stat-number');
    let animatedCounters = false;

    const animateCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const speed = 200; 
            const updateCount = () => {
                const count = +counter.innerText;
                const inc = target / speed;
                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Trigger de contadores al llegar a la sección Hero
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        const statsObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !animatedCounters) {
                animateCounters();
                animatedCounters = true;
            }
        }, { threshold: 0.5 });
        statsObserver.observe(heroStats);
    }

    /* ------------------------------------------------------------------------ */
    /* 4. SLIDER AUTOMÁTICO DE TESTIMONIOS                                      */
    /* ------------------------------------------------------------------------ */
    const track = document.getElementById('testimonialTrack');
    const dotsContainer = document.getElementById('sliderDots');
    
    if (track) {
        const slides = Array.from(track.children);
        let currentIndex = 0;
        let slideInterval;

        // Crear puntos indicadores
        slides.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(index));
            dotsContainer.appendChild(dot);
        });

        const dots = Array.from(dotsContainer.children);

        const updateDots = (index) => {
            dots.forEach(dot => dot.classList.remove('active'));
            dots[index].classList.add('active');
        };

        const goToSlide = (index) => {
            currentIndex = index;
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
            updateDots(currentIndex);
        };

        const nextSlide = () => {
            currentIndex = (currentIndex + 1) % slides.length;
            goToSlide(currentIndex);
        };

        const startAutoPlay = () => {
            slideInterval = setInterval(nextSlide, 5000);
        };

        const stopAutoPlay = () => {
            clearInterval(slideInterval);
        };

        startAutoPlay();

        // Pausar slider al pasar el ratón por encima
        track.addEventListener('mouseenter', stopAutoPlay);
        track.addEventListener('mouseleave', startAutoPlay);
    }

    /* ------------------------------------------------------------------------ */
    /* 5. ACCORDION (PREGUNTAS FRECUENTES)                                      */
    /* ------------------------------------------------------------------------ */
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const currentItem = header.parentElement;
            const isOpen = currentItem.classList.contains('active');

            // Cerrar todos los demás items
            document.querySelectorAll('.accordion-item').forEach(item => {
                item.classList.remove('active');
            });

            // Si no estaba abierto, abrirlo
            if (!isOpen) {
                currentItem.classList.add('active');
            }
        });
    });

    /* ------------------------------------------------------------------------ */
    /* 6. MANEJO DE FORMULARIO DE CONTACTO (REDIRECCIÓN A WHATSAPP)            */
    /* ------------------------------------------------------------------------ */
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nombre = document.getElementById('nombre').value.trim();
            const email = document.getElementById('email').value.trim();
            const telefono = document.getElementById('telefono').value.trim();
            const mensaje = document.getElementById('mensaje').value.trim();

            if (nombre && email && mensaje) {
                // Redirección directa hacia el WhatsApp oficial
                const waMessage = `Hola%20David,%20mi%20nombre%20es%20${encodeURIComponent(nombre)}.%0A%0A*Correo:*%20${encodeURIComponent(email)}%0A*Tel%C3%A9fono:*%20${encodeURIComponent(telefono)}%0A*Mensaje:*%20${encodeURIComponent(mensaje)}`;
                const waUrl = `https://wa.me/50242129423?text=${waMessage}`;

                window.open(waUrl, '_blank');
                contactForm.reset();
            }
        });
    }

    /* ------------------------------------------------------------------------ */
    /* 7. EFECTO RIPPLE EN BOTONES                                              */
    /* ------------------------------------------------------------------------ */
    const rippleButtons = document.querySelectorAll('.ripple');

    rippleButtons.forEach(button => {
        button.addEventListener('click', function (e) {
            const x = e.clientX - e.target.offsetLeft;
            const y = e.clientY - e.target.offsetTop;

            const ripples = document.createElement('span');
            ripples.style.left = x + 'px';
            ripples.style.top = y + 'px';
            this.appendChild(ripples);

            setTimeout(() => {
                ripples.remove();
            }, 1000);
        });
    });
});