/**
 * ArtProdExpert Cases Page — Interactions & Animations
 */

(function() {
    'use strict';

    // ─── DOM READY ───
    document.addEventListener('DOMContentLoaded', function() {
        initNav();
        initScrollReveal();
        initParallax();
        initSmoothScroll();
        initBackToTop();
        initMobileMenu();
        initHeroAnimations();
    });

    // ─── NAVIGATION ───
    function initNav() {
        const nav = document.getElementById('nav');
        if (!nav) return;

        let lastScroll = 0;
        const scrollThreshold = 50;

        function onScroll() {
            const y = window.scrollY || window.pageYOffset;
            if (y > scrollThreshold) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
            lastScroll = y;
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // ─── SMOOTH SCROLL ───
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (!href || href === '#' || href.length < 2) return;

                const target = document.querySelector(href);
                if (!target) return;

                e.preventDefault();

                const navHeight = document.getElementById('nav')?.offsetHeight || 72;
                const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;

                window.scrollTo({
                    top: targetTop,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                const navLinks = document.getElementById('navLinks');
                const burger = document.getElementById('navBurger');
                if (navLinks && navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    burger?.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        });
    }

    // ─── MOBILE MENU ───
    function initMobileMenu() {
        const burger = document.getElementById('navBurger');
        const navLinks = document.getElementById('navLinks');
        if (!burger || !navLinks) return;

        burger.addEventListener('click', function() {
            const isOpen = navLinks.classList.toggle('active');
            burger.classList.toggle('active', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        // Close on link click inside mobile menu
        navLinks.querySelectorAll('.nav-link').forEach(function(link) {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                burger.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ─── SCROLL REVEAL (Intersection Observer) ───
    function initScrollReveal() {
        const reveals = document.querySelectorAll('.reveal');
        if (!reveals.length) return;

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            rootMargin: '0px 0px -80px 0px',
            threshold: 0.08
        });

        reveals.forEach(function(el) {
            observer.observe(el);
        });
    }

    // ─── PARALLAX FOR HERO SCREENS ───
    function initParallax() {
        const screens = document.querySelectorAll('.hero-screen');
        if (!screens.length) return;

        // Only enable on non-touch devices with sufficient width
        const isTouch = window.matchMedia('(pointer: coarse)').matches;
        const isNarrow = window.innerWidth < 1024;
        if (isTouch || isNarrow) return;

        let ticking = false;

        function updateParallax() {
            const scrollY = window.scrollY || window.pageYOffset;
            const hero = document.querySelector('.hero');
            if (!hero) return;

            const heroRect = hero.getBoundingClientRect();
            const heroProgress = -heroRect.top / heroRect.height;

            screens.forEach(function(screen) {
                const speed = parseFloat(screen.dataset.parallaxSpeed) || 0.3;
                const offset = scrollY * speed * 0.15;
                const rotate = scrollY * 0.002 * speed;
                screen.style.transform = 'translateY(' + offset + 'px) rotate(' + rotate + 'deg)';
            });

            ticking = false;
        }

        window.addEventListener('scroll', function() {
            if (!ticking) {
                requestAnimationFrame(updateParallax);
                ticking = true;
            }
        }, { passive: true });
    }

    // ─── HERO ANIMATIONS ───
    function initHeroAnimations() {
        // Add subtle mouse parallax to hero screens
        const hero = document.querySelector('.hero');
        const screens = document.querySelectorAll('.hero-screen');
        if (!hero || !screens.length) return;

        const isTouch = window.matchMedia('(pointer: coarse)').matches;
        if (isTouch) return;

        let mouseX = 0, mouseY = 0;
        let currentX = 0, currentY = 0;
        let animating = false;

        hero.addEventListener('mousemove', function(e) {
            const rect = hero.getBoundingClientRect();
            mouseX = (e.clientX - rect.left - rect.width / 2) / rect.width;
            mouseY = (e.clientY - rect.top - rect.height / 2) / rect.height;
        });

        function animateMouse() {
            currentX += (mouseX - currentX) * 0.05;
            currentY += (mouseY - currentY) * 0.05;

            screens.forEach(function(screen, i) {
                const intensity = (i + 1) * 8;
                screen.style.transform += ' translate(' + (currentX * intensity) + 'px, ' + (currentY * intensity) + 'px)';
            });

            if (Math.abs(mouseX - currentX) > 0.001 || Math.abs(mouseY - currentY) > 0.001) {
                requestAnimationFrame(animateMouse);
            } else {
                animating = false;
            }
        }

        hero.addEventListener('mousemove', function() {
            if (!animating) {
                animating = true;
                requestAnimationFrame(animateMouse);
            }
        });
    }

    // ─── BACK TO TOP ───
    function initBackToTop() {
        const btn = document.getElementById('backToTop');
        if (!btn) return;

        const showThreshold = 600;

        function onScroll() {
            const y = window.scrollY || window.pageYOffset;
            if (y > showThreshold) {
                btn.classList.add('visible');
            } else {
                btn.classList.remove('visible');
            }
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // ─── IMAGE LAZY LOAD ENHANCEMENT ───
    document.querySelectorAll('img[loading="lazy"]').forEach(function(img) {
        img.addEventListener('load', function() {
            img.classList.add('loaded');
        });
        if (img.complete) {
            img.classList.add('loaded');
        }
    });

})();
