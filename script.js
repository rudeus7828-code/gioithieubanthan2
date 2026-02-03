
AOS.init({ duration: 800, once: true, offset: 120 });

// Navbar scroll
window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 80);
});

// Theme toggle
document.getElementById('themeToggle').addEventListener('click', () => {
    const html = document.documentElement;
    const isDark = html.getAttribute('data-theme') === 'dark';
    html.setAttribute('data-theme', isDark ? 'light' : 'dark');

    const icon = document.querySelector('#themeToggle i');
    icon.className = isDark ? 'fas fa-moon' : 'fas fa-sun';
});

// Progress bars
const progressBars = document.querySelectorAll('.progress-bar');
const progressObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.width = entry.target.dataset.width + '%';
        }
    });
}, { threshold: 0.7 });

progressBars.forEach(bar => progressObserver.observe(bar));

// Form demo
document.getElementById('contactForm')?.addEventListener('submit', e => {
    e.preventDefault();
    alert('Cảm ơn bạn đã nhắn cho Dương nha ♡ Mình sẽ trả lời sớm nhất luôn!');
    e.target.reset();
});
