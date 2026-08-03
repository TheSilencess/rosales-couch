/**
 * DAVID ROSALES COACH - LANDING PAGE INTERACTIVIDAD
 * Vanilla JavaScript (ES6+)
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. NAVBAR INTERACTIVA (SCROLL EFFECT & MOBILITY)
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = navToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            if (navToggle) {
                const icon = navToggle.querySelector('i');
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    });

    /* ==========================================================================
       2. SCROLL REVEAL (INTERSECTION OBSERVER)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-scale');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    /* ==========================================================================
       3. CONTADOR DE ESTADÍSTICAS ANIMADO
       ========================================================================== */
    const counters = document.querySelectorAll('.counter');
    let counted = false;

    const statsSection = document.querySelector('.stats-bar');

    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !counted) {
                counters.forEach(counter => {
                    const target = +counter.getAttribute('data-target');
                    const duration = 2000; // 2 segundos
                    const step = target / (duration / 16);

                    let current = 0;
                    const updateCounter = () => {
                        current += step;
                        if (current < target) {
                            counter.innerText = Math.ceil(current);
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.innerText = target;
                        }
                    };
                    updateCounter();
                });
                counted = true;
            }
        }, { threshold: 0.5 });

        statsObserver.observe(statsSection);
    }

    /* ==========================================================================
       4. TESTIMONIAL SLIDER AUTOMÁTICO (CENTRADOCENTRADO)
       ========================================================================== */
    const slider = document.getElementById('testimonialSlider');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    const dotsContainer = document.getElementById('sliderDots');

    if (slider) {
        const slides = slider.querySelectorAll('.testimonial-card');
        let currentIndex = 0;
        let slideInterval;

        // Generar dots
        if (dotsContainer) {
            dotsContainer.innerHTML = ''; // Limpiar dots previos si existieran
            slides.forEach((_, index) => {
                const dot = document.createElement('div');
                dot.classList.add('dot');
                if (index === 0) dot.classList.add('active');
                dot.addEventListener('click', () => goToSlide(index));
                dotsContainer.appendChild(dot);
            });
        }

        const updateDots = () => {
            if (!dotsContainer) return;
            const dots = dotsContainer.querySelectorAll('.dot');
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentIndex);
            });
        };

        const goToSlide = (index) => {
            currentIndex = index;
            
            const targetSlide = slides[currentIndex];
            const containerWidth = slider.parentElement.offsetWidth;
            const slideOffsetLeft = targetSlide.offsetLeft;
            const slideWidth = targetSlide.offsetWidth;

            // Calcula la distancia necesaria para posicionar el centro de la tarjeta activa en el centro del viewport
            const offset = slideOffsetLeft - (containerWidth / 2) + (slideWidth / 2);
            slider.style.transform = `translateX(-${offset}px)`;

            updateDots();
        };

        const nextSlide = () => {
            currentIndex = (currentIndex + 1) % slides.length;
            goToSlide(currentIndex);
        };

        const prevSlide = () => {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            goToSlide(currentIndex);
        };

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                resetTimer();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                prevSlide();
                resetTimer();
            });
        }

        const startTimer = () => {
            slideInterval = setInterval(nextSlide, 5000);
        };

        const resetTimer = () => {
            clearInterval(slideInterval);
            startTimer();
        };

        // Recalcular posición si cambia el tamaño de la ventana
        window.addEventListener('resize', () => goToSlide(currentIndex));

        // Inicializar centrado de la primera diapositiva
        setTimeout(() => goToSlide(0), 50);
        startTimer();
    }

    /* ==========================================================================
       5. FAQ ACORDEÓN
       ========================================================================== */
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Cerrar todos
                faqItems.forEach(otherItem => otherItem.classList.remove('active'));

                // Abrir actual si no estaba activo
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        }
    });

    /* ==========================================================================
       6. RIPPLE EFFECT EN BOTONES
       ========================================================================== */
    const rippleButtons = document.querySelectorAll('.ripple-btn');

    rippleButtons.forEach(button => {
        button.addEventListener('click', function (e) {
            const rect = e.target.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;

            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

});