// Main JS: theme toggle, nav behavior, loader, scroll reveals, basic Three.js background

// Theme toggle
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const storedTheme = localStorage.getItem('theme');
if (storedTheme === 'light') body.classList.add('light-mode');

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    const isLight = body.classList.contains('light-mode');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// Loader
window.addEventListener('load', () => {
    const loader = document.getElementById('site-loader');
    loader.classList.add('hidden');
});

// Nav scroll behavior
const nav = document.getElementById('main-nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 20) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
});

// Simple scroll reveal
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.15 });

document.querySelectorAll('section, .skill-card, .project-card, .timeline-item').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// Basic Three.js particles background for hero
(function initThree() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;

    const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    const geometry = new THREE.BufferGeometry();
    const vertices = [];
    const count = 800;
    for (let i = 0; i < count; i++) {
        const x = (Math.random() - 0.5) * 80;
        const y = (Math.random() - 0.5) * 40;
        const z = (Math.random() - 0.5) * 80;
        vertices.push(x, y, z);
    }
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));

    const material = new THREE.PointsMaterial({ color: 0x0071e3, size: 0.6, transparent: true, opacity: 0.9 });
    const points = new THREE.Points(geometry, material);
    scene.add(points);

    function animate() {
        requestAnimationFrame(animate);
        points.rotation.y += 0.0015;
        points.rotation.x += 0.0005;
        renderer.render(scene, camera);
    }

    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
})();

// Typing animation for hero subtitle
function typeSubtitle(selector, speed = 30, startDelay = 600) {
    const el = document.querySelector(selector);
    if (!el) return;
    const fullText = el.textContent.trim();
    // clear existing text and add cursor class
    el.textContent = '';
    el.classList.add('typewriter');
    // ensure subtitle is visible while typing (override any CSS animation opacity)
    el.style.opacity = '1';

    let i = 0;
    const timer = setInterval(() => {
        el.textContent += fullText.charAt(i);
        i += 1;
        if (i >= fullText.length) {
            clearInterval(timer);
        }
    }, speed);
}

window.addEventListener('load', () => {
    // start typing immediately on load
    typeSubtitle('.hero-subtitle', 28);
});
