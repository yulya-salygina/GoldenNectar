(function () {
    'use strict';

    // === Create floating particles ===
    function createParticles() {
        var container = document.getElementById('particles');
        if (!container) return;

        var particleCount = 20;
        var slogans = [
            'Пространство тишины',
            'Найди себя',
            'Вдохни тишину',
            'Коснусь неба',
            'Искусство покоя'
        ];

        for (var i = 0; i < particleCount; i++) {
            var particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDuration = (12 + Math.random() * 15) + 's';
            particle.style.animationDelay = (Math.random() * 10) + 's';
            particle.style.width = (2 + Math.random() * 4) + 'px';
            particle.style.height = particle.style.width;
            container.appendChild(particle);
        }
        
        // Hero slogan rotation
        var sloganEl = document.getElementById('hero-slogan');
        if (sloganEl) {
            var currentSlogan = 0;
            setInterval(function () {
                currentSlogan = (currentSlogan + 1) % slogans.length;
                sloganEl.style.opacity = '0';
                setTimeout(function () {
                    sloganEl.textContent = slogans[currentSlogan];
                    sloganEl.style.opacity = '1';
                }, 500);
            }, 4000);
        }
    }

    // === Loader ===
    function initLoader() {
        var loader = document.querySelector('.loader');
        if (!loader) return;

        function hideLoader() {
            loader.classList.add('loader--hidden');
            setTimeout(function () {
                loader.style.display = 'none';
            }, 800);
        }

        if (document.readyState === 'complete') {
            setTimeout(hideLoader, 500);
        } else {
            window.addEventListener('load', function () {
                setTimeout(hideLoader, 500);
            });
        }
        setTimeout(hideLoader, 3000);
    }

    // === Header: sticky + scroll behavior ===
    function initHeader() {
        var header = document.querySelector('.spa-header');
        if (!header) return;

        var scrollThreshold = 50;

        function onScroll() {
            if (window.scrollY > scrollThreshold) {
                header.classList.add('spa-header--scrolled');
            } else {
                header.classList.remove('spa-header--scrolled');
            }
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // === Burger menu ===
    function initBurger() {
        var burger = document.querySelector('.spa-header__burger');
        var nav = document.querySelector('.spa-header__nav');
        if (!burger || !nav) return;

        var isOpen = false;

        function openMenu() {
            isOpen = true;
            burger.classList.add('spa-header__burger--active');
            nav.classList.add('spa-header__nav--open');
            document.body.style.overflow = 'hidden';
        }

        function closeMenu() {
            isOpen = false;
            burger.classList.remove('spa-header__burger--active');
            nav.classList.remove('spa-header__nav--open');
            document.body.style.overflow = '';
        }

        function toggleMenu() {
            isOpen ? closeMenu() : openMenu();
        }

        burger.addEventListener('click', function (e) {
            e.stopPropagation();
            toggleMenu();
        });

        var links = nav.querySelectorAll('.spa-header__link');
        links.forEach(function (link) {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('click', function (e) {
            if (isOpen && !nav.contains(e.target) && !burger.contains(e.target)) {
                closeMenu();
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && isOpen) closeMenu();
        });

        window.addEventListener('resize', function () {
            if (window.innerWidth > 768 && isOpen) closeMenu();
        });
    }

    // === Scroll-to-top button ===
    function initScrollTop() {
        var btn = document.querySelector('.scroll-top');
        if (!btn) return;

        function onScroll() {
            if (window.scrollY > 400) {
                btn.classList.add('scroll-top--visible');
            } else {
                btn.classList.remove('scroll-top--visible');
            }
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        btn.addEventListener('click', function (e) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // === Intersection Observer: fade-in-up ===
    function initScrollAnimations() {
        var selectors = [
            '.ritual-card',
            '.master-card',
            '.review-card',
            '.about',
            '.contact',
            '.section__header',
            '.parallax-quote__content',
            '.gallery__item'
        ];

        var elements = document.querySelectorAll(selectors.join(', '));

        elements.forEach(function (el) {
            el.classList.add('fade-in-up');
        });

        if (!('IntersectionObserver' in window)) {
            elements.forEach(function (el) {
                el.classList.add('fade-in-up--visible');
            });
            return;
        }

        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('fade-in-up--visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );

        elements.forEach(function (el) {
            observer.observe(el);
        });
    }

    // === Smooth scroll for anchor links ===
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
            anchor.addEventListener('click', function (e) {
                var targetId = this.getAttribute('href');
                if (targetId === '#') return;

                var target = document.querySelector(targetId);
                if (!target) return;

                e.preventDefault();

                var header = document.querySelector('.spa-header');
                var headerHeight = header ? header.offsetHeight : 0;
                var targetPosition =
                    target.getBoundingClientRect().top + window.scrollY - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth',
                });
            });
        });
    }

    // === Form validation + feedback ===
    function initForm() {
        var form = document.querySelector('.contact__form');
        if (!form) return;

        form.addEventListener('submit', function (e) {
            e.preventDefault();

            var inputs = form.querySelectorAll('.form__input[required]');
            var valid = true;

            inputs.forEach(function (input) {
                if (!input.value.trim()) {
                    valid = false;
                    input.classList.add('form__input--error');
                } else {
                    input.classList.remove('form__input--error');
                }
            });

            if (!valid) {
                showFormMessage('Пожалуйста, заполните все обязательные поля', 'error');
                return;
            }

            var btn = form.querySelector('button[type="submit"]');
            var originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Отправка...';
            btn.disabled = true;

            setTimeout(function () {
                btn.innerHTML = '<i class="fas fa-check"></i> Отправлено!';
                btn.classList.add('btn--success');
                showFormMessage(
                    'Спасибо! Мы свяжемся с вами в ближайшее время.',
                    'success'
                );
                form.reset();

                setTimeout(function () {
                    btn.innerHTML = originalText;
                    btn.disabled = false;
                    btn.classList.remove('btn--success');
                }, 3000);
            }, 1500);
        });

        form.querySelectorAll('.form__input').forEach(function (input) {
            input.addEventListener('input', function () {
                this.classList.remove('form__input--error');
            });
        });
    }

    function showFormMessage(text, type) {
        var form = document.querySelector('.contact__form');
        if (!form) return;

        var oldMsg = form.querySelector('.form__message');
        if (oldMsg) oldMsg.remove();

        var msg = document.createElement('div');
        msg.className = 'form__message form__message--' + type;
        msg.textContent = text;
        form.prepend(msg);

        setTimeout(function () {
            msg.classList.add('form__message--visible');
        }, 10);

        setTimeout(function () {
            msg.classList.remove('form__message--visible');
            setTimeout(function () {
                msg.remove();
            }, 300);
        }, 5000);
    }

    // === Counter animation for stats ===
    function initCounters() {
        var counters = document.querySelectorAll('.about__stat-number');
        if (!counters.length) return;

        if (!('IntersectionObserver' in window)) return;

        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        animateCounter(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.5 }
        );

        counters.forEach(function (counter) {
            observer.observe(counter);
        });
    }

    function animateCounter(el) {
        var text = el.textContent.trim();
        var numMatch = text.match(/^(\d+)/);
        if (!numMatch) return;

        var target = parseInt(numMatch[1], 10);
        var suffix = text.replace(/^\d+/, '');
        var duration = 1500;
        var startTime = null;

        function easeOutQuad(t) {
            return t * (2 - t);
        }

        function step(timestamp) {
            if (!startTime) startTime = timestamp;
            var progress = Math.min((timestamp - startTime) / duration, 1);
            var eased = easeOutQuad(progress);
            var current = Math.round(eased * target);

            el.textContent = current + suffix;

            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                el.textContent = text;
            }
        }

        requestAnimationFrame(step);
    }

    // === Active nav link on scroll ===
    function initActiveNav() {
        var sections = document.querySelectorAll('section[id]');
        var navLinks = document.querySelectorAll('.spa-header__link');
        if (!sections.length || !navLinks.length) return;

        function onScroll() {
            var scrollY = window.scrollY + 120;
            var current = '';

            sections.forEach(function (section) {
                var top = section.offsetTop;
                var height = section.offsetHeight;
                if (scrollY >= top && scrollY < top + height) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(function (link) {
                link.classList.remove('spa-header__link--active');
                                if (link.getAttribute('href') === '#' + current) {
                    link.classList.add('spa-header__link--active');
                }
            });
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // === Gallery carousel ===
    function initGalleryCarousel() {
        var items = document.querySelectorAll('.gallery__item');
        if (!items.length) return;

        // Add click to enlarge
        items.forEach(function (item) {
            item.addEventListener('click', function () {
                var img = this.querySelector('img');
                var caption = this.querySelector('.gallery__caption');
                
                // Create modal
                var modal = document.createElement('div');
                modal.className = 'gallery-modal';
                modal.innerHTML = '<div class="gallery-modal__overlay"></div>' +
                    '<div class="gallery-modal__content">' +
                    '<img src="' + img.src + '" alt="' + img.alt + '">' +
                    (caption ? '<div class="gallery-modal__caption">' + caption.textContent + '</div>' : '') +
                    '<button class="gallery-modal__close"><i class="fas fa-times"></i></button>' +
                    '</div>';
                
                document.body.appendChild(modal);
                document.body.style.overflow = 'hidden';
                
                setTimeout(function () {
                    modal.classList.add('gallery-modal--visible');
                }, 10);
                
                function closeModal() {
                    modal.classList.remove('gallery-modal--visible');
                    setTimeout(function () {
                        modal.remove();
                        document.body.style.overflow = '';
                    }, 300);
                }
                
                modal.querySelector('.gallery-modal__close').addEventListener('click', closeModal);
                modal.querySelector('.gallery-modal__overlay').addEventListener('click', closeModal);
                document.addEventListener('keydown', function escHandler(e) {
                    if (e.key === 'Escape') {
                        closeModal();
                        document.removeEventListener('keydown', escHandler);
                    }
                });
            });
        });
    }

    // === Keyboard accessibility for cards ===
    function initCardAccessibility() {
        var cards = document.querySelectorAll('.ritual-card, .master-card');
        cards.forEach(function (card) {
            card.setAttribute('tabindex', '0');
            card.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    var btn = card.querySelector('.btn');
                    if (btn) btn.click();
                }
            });
        });
    }

    // === Add CSS for gallery modal ===
    function addGalleryModalStyles() {
        var style = document.createElement('style');
        style.textContent = 
            '.gallery-modal {' +
            '    position: fixed;' +
            '    top: 0;' +
            '    left: 0;' +
            '    width: 100%;' +
            '    height: 100%;' +
            '    z-index: 10000;' +
            '    display: flex;' +
            '    align-items: center;' +
            '    justify-content: center;' +
            '    opacity: 0;' +
            '    transition: opacity 0.3s ease;' +
            '}' +
            '.gallery-modal--visible {' +
            '    opacity: 1;' +
            '}' +
            '.gallery-modal__overlay {' +
            '    position: absolute;' +
            '    top: 0;' +
            '    left: 0;' +
            '    width: 100%;' +
            '    height: 100%;' +
            '    background: rgba(10, 10, 10, 0.95);' +
            '}' +
            '.gallery-modal__content {' +
            '    position: relative;' +
            '    z-index: 2;' +
            '    max-width: 90%;' +
            '    max-height: 90%;' +
            '}' +
            '.gallery-modal__content img {' +
            '    max-width: 100%;' +
            '    max-height: 80vh;' +
            '    border-radius: 16px;' +
            '    box-shadow: 0 0 40px rgba(191, 158, 75, 0.3);' +
            '}' +
            '.gallery-modal__caption {' +
            '    text-align: center;' +
            '    color: #bf9e4b;' +
            '    font-family: "Playfair Display", serif;' +
            '    font-size: 18px;' +
            '    margin-top: 16px;' +
            '}' +
            '.gallery-modal__close {' +
            '    position: absolute;' +
            '    top: -50px;' +
            '    right: 0;' +
            '    width: 44px;' +
            '    height: 44px;' +
            '    background: rgba(191, 158, 75, 0.2);' +
            '    border: 2px solid #bf9e4b;' +
            '    border-radius: 50%;' +
            '    color: #bf9e4b;' +
            '    font-size: 18px;' +
            '    cursor: pointer;' +
            '    transition: all 0.3s ease;' +
            '}' +
            '.gallery-modal__close:hover {' +
            '    background: #bf9e4b;' +
            '    color: #0a0a0a;' +
            '}';
        document.head.appendChild(style);
    }

    // === Init all ===
    function init() {
        createParticles();
        initLoader();
        initHeader();
        initBurger();
        initScrollTop();
        initScrollAnimations();
        initSmoothScroll();
        initForm();
        initCounters();
        initActiveNav();
        initGalleryCarousel();
        initCardAccessibility();
        addGalleryModalStyles();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();