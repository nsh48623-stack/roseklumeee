/* ===================================================
   ROSELUME — SCRIPT.JS
   Luxury Pink Rose Jewelry Brand
   All interactive features
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    if (window.lucide) lucide.createIcons();

    /* ==================== LOADER ==================== */
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 2800);
    });
    // Fallback: hide loader after 4s no matter what
    setTimeout(() => loader.classList.add('hidden'), 4000);

    /* ==================== CURSOR GLOW ==================== */
    const cursorGlow = document.getElementById('cursor-glow');
    let mouseX = 0, mouseY = 0, glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!cursorGlow.classList.contains('visible')) {
            cursorGlow.classList.add('visible');
        }
    });

    // Smooth cursor follow
    function animateCursor() {
        glowX += (mouseX - glowX) * 0.15;
        glowY += (mouseY - glowY) * 0.15;
        cursorGlow.style.left = glowX + 'px';
        cursorGlow.style.top = glowY + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Glow enlargement on interactive elements
    const interactives = document.querySelectorAll('a, button, .product-card, .gallery-item');
    interactives.forEach(el => {
        el.addEventListener('mouseenter', () => cursorGlow.classList.add('hovering'));
        el.addEventListener('mouseleave', () => cursorGlow.classList.remove('hovering'));
    });

    /* ==================== NAVBAR ==================== */
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');

    // Scroll: add .scrolled class
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    });

    // Mobile toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    // Close mobile nav on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });

    /* ==================== PARALLAX HERO ==================== */
    const heroBg = document.querySelector('.hero-parallax-bg');
    window.addEventListener('scroll', () => {
        if (heroBg) {
            const offset = window.scrollY * 0.35;
            heroBg.style.transform = `translateY(${offset}px) scale(1.1)`;
        }
    });

    /* ==================== SCROLL ANIMATIONS ==================== */
    const animElements = document.querySelectorAll('[data-animate]');
    const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -50px 0px' };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = parseInt(entry.target.dataset.delay || 0);
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animElements.forEach(el => observer.observe(el));

    /* ==================== FLOATING ROSE PETALS ==================== */
    const canvas = document.getElementById('petals-canvas');
    const ctx = canvas.getContext('2d');
    let petals = [];
    const PETAL_COUNT = 25;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Petal {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = -20 - Math.random() * 100;
            this.size = 4 + Math.random() * 8;
            this.speedY = 0.3 + Math.random() * 0.8;
            this.speedX = (Math.random() - 0.5) * 0.6;
            this.rotation = Math.random() * Math.PI * 2;
            this.rotSpeed = (Math.random() - 0.5) * 0.03;
            this.opacity = 0.15 + Math.random() * 0.3;
            this.sway = Math.random() * 2;
            this.swaySpeed = 0.01 + Math.random() * 0.02;
            this.swayOffset = Math.random() * Math.PI * 2;
            // Petal color variants
            const colors = [
                'rgba(255,111,145,', 'rgba(248,200,220,',
                'rgba(255,150,170,', 'rgba(212,175,55,'
            ];
            this.color = colors[Math.floor(Math.random() * colors.length)];
        }
        update() {
            this.y += this.speedY;
            this.x += this.speedX + Math.sin(this.swayOffset) * this.sway * 0.3;
            this.swayOffset += this.swaySpeed;
            this.rotation += this.rotSpeed;
            if (this.y > canvas.height + 20) this.reset();
        }
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color + this.opacity + ')';

            // Draw petal shape
            ctx.beginPath();
            ctx.moveTo(0, -this.size);
            ctx.bezierCurveTo(
                this.size * 0.8, -this.size * 0.5,
                this.size * 0.8, this.size * 0.5,
                0, this.size
            );
            ctx.bezierCurveTo(
                -this.size * 0.8, this.size * 0.5,
                -this.size * 0.8, -this.size * 0.5,
                0, -this.size
            );
            ctx.fill();
            ctx.restore();
        }
    }

    // Create petals
    for (let i = 0; i < PETAL_COUNT; i++) {
        const p = new Petal();
        p.y = Math.random() * canvas.height; // Spread initially
        petals.push(p);
    }

    function animatePetals() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        petals.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(animatePetals);
    }
    animatePetals();

    /* ==================== ANTI-GRAVITY / UNLEASH ROMANCE ==================== */
    const unleashBtn = document.getElementById('unleash-btn');
    const arena = document.getElementById('physics-arena');
    let physicsActive = false;
    let physicsItems = [];
    let physicsRAF = null;

    const GRAVITY = 0.35;
    const BOUNCE = 0.65;
    const FRICTION = 0.98;

    const jewelryEmojis = ['💍', '📿', '💎', '🌹', '✨', '👑', '💗', '🌸', '🦋', '🎀'];

    class PhysicsItem {
        constructor(arenaW, arenaH) {
            this.size = 40 + Math.random() * 30;
            this.x = Math.random() * (arenaW - this.size);
            this.y = -this.size - Math.random() * 300;
            this.vx = (Math.random() - 0.5) * 4;
            this.vy = Math.random() * 2;
            this.rotation = Math.random() * 360;
            this.rotSpeed = (Math.random() - 0.5) * 6;
            this.emoji = jewelryEmojis[Math.floor(Math.random() * jewelryEmojis.length)];
            this.dragging = false;
            this.dragOffsetX = 0;
            this.dragOffsetY = 0;

            // Create DOM element
            this.el = document.createElement('div');
            this.el.className = 'physics-item';
            this.el.textContent = this.emoji;
            this.el.style.cssText = `
                position: absolute;
                width: ${this.size}px;
                height: ${this.size}px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: ${this.size * 0.55}px;
                border-radius: 50%;
                background: rgba(255,111,145,0.12);
                border: 1px solid rgba(255,111,145,0.25);
                box-shadow: 0 0 16px rgba(255,111,145,0.2);
                cursor: grab;
                user-select: none;
                touch-action: none;
                transition: box-shadow 0.2s;
                z-index: 5;
            `;

            // Drag handlers
            this.el.addEventListener('pointerdown', (e) => {
                this.dragging = true;
                this.el.style.cursor = 'grabbing';
                this.el.style.boxShadow = '0 0 32px rgba(255,111,145,0.5)';
                const rect = arena.getBoundingClientRect();
                this.dragOffsetX = e.clientX - rect.left - this.x;
                this.dragOffsetY = e.clientY - rect.top - this.y;
                this.vx = 0;
                this.vy = 0;
                e.preventDefault();
            });

            arena.appendChild(this.el);
        }

        update(arenaW, arenaH) {
            if (this.dragging) return;

            this.vy += GRAVITY;
            this.vx *= FRICTION;
            this.x += this.vx;
            this.y += this.vy;
            this.rotation += this.rotSpeed;

            // Floor bounce
            if (this.y + this.size > arenaH) {
                this.y = arenaH - this.size;
                this.vy *= -BOUNCE;
                this.rotSpeed *= 0.9;
                if (Math.abs(this.vy) < 0.5) this.vy = 0;
            }
            // Walls
            if (this.x < 0) { this.x = 0; this.vx *= -BOUNCE; }
            if (this.x + this.size > arenaW) { this.x = arenaW - this.size; this.vx *= -BOUNCE; }
            // Ceiling
            if (this.y < 0) { this.y = 0; this.vy *= -BOUNCE; }
        }

        render() {
            this.el.style.transform = `translate(${this.x}px, ${this.y}px) rotate(${this.rotation}deg)`;
        }
    }

    // Global pointer handlers for dragging
    document.addEventListener('pointermove', (e) => {
        physicsItems.forEach(item => {
            if (item.dragging) {
                const rect = arena.getBoundingClientRect();
                item.x = e.clientX - rect.left - item.dragOffsetX;
                item.y = e.clientY - rect.top - item.dragOffsetY;
            }
        });
    });
    document.addEventListener('pointerup', () => {
        physicsItems.forEach(item => {
            if (item.dragging) {
                item.dragging = false;
                item.el.style.cursor = 'grab';
                item.el.style.boxShadow = '0 0 16px rgba(255,111,145,0.2)';
                item.vy = 2; // Small downward kick after release
            }
        });
    });

    function runPhysics() {
        const arenaW = arena.clientWidth;
        const arenaH = arena.clientHeight;
        physicsItems.forEach(item => {
            item.update(arenaW, arenaH);
            item.render();
        });
        physicsRAF = requestAnimationFrame(runPhysics);
    }

    unleashBtn.addEventListener('click', () => {
        if (physicsActive) {
            // Reset
            physicsItems.forEach(item => item.el.remove());
            physicsItems = [];
            cancelAnimationFrame(physicsRAF);
            physicsActive = false;
            unleashBtn.textContent = 'Unleash Romance';
            return;
        }

        physicsActive = true;
        unleashBtn.textContent = 'Reset';

        const arenaW = arena.clientWidth;
        const arenaH = arena.clientHeight;
        const count = 18;

        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                physicsItems.push(new PhysicsItem(arenaW, arenaH));
            }, i * 80);
        }

        runPhysics();
    });

    /* ==================== NEWSLETTER FORM ==================== */
    const form = document.getElementById('newsletter-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input');
        if (input.value) {
            input.value = '';
            const btn = form.querySelector('button');
            const original = btn.textContent;
            btn.textContent = '✓ Subscribed!';
            btn.style.background = 'linear-gradient(135deg, #D4AF37, #b8992e)';
            setTimeout(() => {
                btn.textContent = original;
                btn.style.background = '';
            }, 2500);
        }
    });

    /* ==================== SMOOTH SCROLL FOR ANCHOR LINKS ==================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});
