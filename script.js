/* ─── Cursor ─── */
const cur = document.getElementById('cursor');
const curG = document.getElementById('cursor-glow');
let mx = -200, my = -200;

document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cur.style.left = mx + 'px';
    cur.style.top = my + 'px';
    curG.style.left = mx + 'px';
    curG.style.top = my + 'px';
});

/* Flicker cursor on hover of frames */
document.querySelectorAll('.artwork-frame, .enter-btn, .plaque').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cur.style.transform = 'translate(-50%,-50%) scale(1.6)';
        cur.style.boxShadow = '0 0 18px 6px rgba(240,180,60,0.5), 0 0 40px 12px rgba(200,130,30,0.22)';
    });
    el.addEventListener('mouseleave', () => {
        cur.style.transform = 'translate(-50%,-50%) scale(1)';
        cur.style.boxShadow = '0 0 12px 4px rgba(240,180,60,0.35), 0 0 30px 8px rgba(200,130,30,0.15)';
    });
});

/* ─── Moonbeam follows scroll ─── */
const beam = document.getElementById('moonbeam');
window.addEventListener('scroll', () => {
    const scrollFrac = window.scrollY / (document.body.scrollHeight - window.innerHeight);
    const x = 30 + 40 * scrollFrac;
    beam.style.left = x + '%';
});

/* ─── Stars ─── */
const sc = document.getElementById('stars-canvas');
const sCtx = sc.getContext('2d');

function resizeStars() {
    sc.width = window.innerWidth;
    sc.height = window.innerHeight;
}
resizeStars();
window.addEventListener('resize', resizeStars);

const STARS = Array.from({ length: 240 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() * 1.0 + 0.15,
    o: Math.random() * 0.5 + 0.1,
    spd: Math.random() * 0.002 + 0.0005,
    ph: Math.random() * Math.PI * 2
}));

function animStars(t) {
    sCtx.clearRect(0, 0, sc.width, sc.height);
    STARS.forEach(s => {
        const a = s.o * (0.5 + 0.5 * Math.sin(t * s.spd * 60 + s.ph));
        sCtx.beginPath();
        sCtx.arc(s.x * sc.width, s.y * sc.height, s.r, 0, Math.PI * 2);
        sCtx.fillStyle = `rgba(220,210,190,${a})`;
        sCtx.fill();
    });
    requestAnimationFrame(animStars);
}
requestAnimationFrame(animStars);

/* ─── Scroll reveal ─── */
const revEls = document.querySelectorAll('.reveal');
const revObs = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
        if (e.isIntersecting) {
            setTimeout(() => e.target.classList.add('visible'), 80);
        }
    });
}, { threshold: 0.1 });
revEls.forEach(el => revObs.observe(el));

/* ─── Painting spotlight follows mouse proximity ─── */
document.querySelectorAll('.painting-scene').forEach(scene => {
    const spot = scene.querySelector('.painting-spotlight');
    if (!spot) return;
    scene.addEventListener('mousemove', e => {
        const rect = scene.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        spot.style.transform = `translateX(calc(-50% + ${x * 0.12}px))`;
    });
    scene.addEventListener('mouseleave', () => {
        spot.style.transform = 'translateX(-50%)';
    });
});