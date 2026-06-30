/* ============================================================
   SYAHRUL DZAKI ABDULLAH — Portfolio
   Shared interactivity: nav, status bar clock, scroll reveals
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    /* ---------- Mobile nav toggle ---------- */
    const toggle = document.querySelector('.nav-toggle');
    const links = document.querySelector('.nav-links');
    if (toggle && links) {
        toggle.addEventListener('click', () => {
            links.classList.toggle('open');
            toggle.textContent = links.classList.contains('open') ? '×' : '☰';
        });
        links.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                links.classList.remove('open');
                toggle.textContent = '☰';
            });
        });
    }

    /* ---------- Status bar: live clock ---------- */
    const clockEl = document.getElementById('sb-clock');

    function tick() {
        if (!clockEl) return;
        const d = new Date();
        const hh = String(d.getHours()).padStart(2, '0');
        const mm = String(d.getMinutes()).padStart(2, '0');
        const ss = String(d.getSeconds()).padStart(2, '0');
        clockEl.textContent = `${hh}:${mm}:${ss}`;
    }
    tick();
    setInterval(tick, 1000);

    /* ---------- Status bar: rotating status message ---------- */
    const statusEl = document.getElementById('sb-status');
    const statuses = [
        'status: open for internship',
        'currently debugging life, not just code',
        'compiling new ideas...',
        'open to collaboration'
    ];
    let sIdx = 0;
    if (statusEl) {
        setInterval(() => {
            sIdx = (sIdx + 1) % statuses.length;
            statusEl.style.opacity = 0;
            setTimeout(() => {
                statusEl.textContent = statuses[sIdx];
                statusEl.style.opacity = 1;
            }, 250);
        }, 4200);
    }

    /* ---------- Active nav link by scroll position ---------- */
    const navAnchors = document.querySelectorAll('.nav-links a[href*="#"]');
    const sections = [];
    navAnchors.forEach(a => {
        const id = a.getAttribute('href').split('#')[1];
        const el = document.getElementById(id);
        if (el) sections.push({ id, el, a });
    });

    function onScroll() {
        let current = null;
        sections.forEach(s => {
            const rect = s.el.getBoundingClientRect();
            if (rect.top <= 140 && rect.bottom > 140) current = s.id;
        });
        sections.forEach(s => s.a.classList.toggle('active', s.id === current));
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------- Scroll reveal ---------- */
    const revealEls = document.querySelectorAll('.reveal, .skill-row');
    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in');
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));

    /* ---------- Contact form (demo only, no backend) ---------- */
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const original = btn.textContent;
            btn.textContent = 'Terkirim ✓';
            form.reset();
            setTimeout(() => { btn.textContent = original; }, 2400);
        });
    }

});