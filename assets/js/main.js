/* ============================================================
   ICDM 2029 — shared behaviour
   Vanilla JS, no dependencies. Loaded with `defer`.

   1. Mobile navigation drawer + collapsible submenus
   2. Hero carousel (auto-activates only when >1 slide exists)
   3. Inert handling for pages that are not built yet (.is-tba)
   ============================================================ */

(function () {
    'use strict';

    /* --------------------------------------------------------
       1. Navigation
       -------------------------------------------------------- */
    function initNavigation() {
        var toggle = document.querySelector('.mobile-menu-toggle');
        var nav = document.querySelector('.main-nav');

        if (toggle && nav) {
            toggle.addEventListener('click', function () {
                var open = nav.classList.toggle('mobile-open');
                toggle.classList.toggle('active', open);
                toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            });
        }

        // Tag top-level items that own a submenu so CSS can style the caret
        // without relying on :has() support.
        var topItems = document.querySelectorAll('.nav-menu > li');
        Array.prototype.forEach.call(topItems, function (li) {
            if (li.querySelector('.dropdown-menu')) {
                li.classList.add('has-dropdown');
            }
        });

        // On narrow screens the top-level link toggles its submenu instead of
        // navigating, so the child pages stay reachable by tap.
        function isMobile() {
            return window.innerWidth <= 768;
        }

        document.addEventListener('click', function (event) {
            var link = event.target.closest('.nav-menu > li.has-dropdown > a');
            if (!link || !isMobile()) {
                return;
            }
            event.preventDefault();
            link.parentNode.classList.toggle('menu-open');
        });

        // Leaving mobile width: drop any expanded state so the desktop
        // hover menus behave normally.
        var resizeTimer;
        window.addEventListener('resize', function () {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function () {
                if (isMobile()) {
                    return;
                }
                if (nav) {
                    nav.classList.remove('mobile-open');
                }
                if (toggle) {
                    toggle.classList.remove('active');
                    toggle.setAttribute('aria-expanded', 'false');
                }
                Array.prototype.forEach.call(
                    document.querySelectorAll('.nav-menu > li.menu-open'),
                    function (li) { li.classList.remove('menu-open'); }
                );
            }, 120);
        });
    }

    /* --------------------------------------------------------
       2. Hero carousel
       Single slide -> controls hidden, no timer started.
       -------------------------------------------------------- */
    function initHero() {
        var slider = document.getElementById('heroSlider');
        if (!slider) {
            return;
        }

        var slides = slider.querySelectorAll('.hero-slide');
        var controls = document.querySelector('.hero-controls');
        var indicatorWrap = document.querySelector('.hero-indicators');

        if (slides.length < 2) {
            if (controls) {
                controls.hidden = true;
            }
            if (slides.length === 1) {
                slides[0].classList.add('active');
            }
            return;
        }

        var current = 0;
        var timer = null;
        var indicators = [];

        if (indicatorWrap) {
            indicatorWrap.innerHTML = '';
            Array.prototype.forEach.call(slides, function (_, i) {
                var dot = document.createElement('button');
                dot.type = 'button';
                dot.setAttribute('aria-label', 'Show slide ' + (i + 1));
                dot.addEventListener('click', function () {
                    show(i);
                    restart();
                });
                indicatorWrap.appendChild(dot);
                indicators.push(dot);
            });
        }

        function show(index) {
            current = (index + slides.length) % slides.length;
            Array.prototype.forEach.call(slides, function (slide, i) {
                slide.classList.toggle('active', i === current);
            });
            indicators.forEach(function (dot, i) {
                var active = i === current;
                dot.classList.toggle('active', active);
                dot.setAttribute('aria-current', active ? 'true' : 'false');
            });
        }

        function start() {
            stop();
            timer = setInterval(function () { show(current + 1); }, 6000);
        }

        function stop() {
            if (timer) {
                clearInterval(timer);
                timer = null;
            }
        }

        function restart() {
            stop();
            start();
        }

        var prev = document.querySelector('.hero-prev');
        var next = document.querySelector('.hero-next');

        if (prev) {
            prev.addEventListener('click', function () { show(current - 1); restart(); });
        }
        if (next) {
            next.addEventListener('click', function () { show(current + 1); restart(); });
        }

        slider.addEventListener('mouseenter', stop);
        slider.addEventListener('mouseleave', start);
        slider.addEventListener('focusin', stop);
        slider.addEventListener('focusout', start);

        show(0);

        if (!window.matchMedia || !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            start();
        }
    }

    /* --------------------------------------------------------
       3. Parked links
       Pages flagged .is-tba have no destination yet. Keep them
       visible for orientation but non-navigating and skipped by
       keyboard focus, so nobody lands on a 404.
       -------------------------------------------------------- */
    function initParkedLinks() {
        var parked = document.querySelectorAll('.is-tba > a[href="#"]');
        Array.prototype.forEach.call(parked, function (link) {
            link.setAttribute('aria-disabled', 'true');
            link.setAttribute('tabindex', '-1');
            link.addEventListener('click', function (event) {
                event.preventDefault();
            });
        });
    }

    initNavigation();
    initHero();
    initParkedLinks();
})();
