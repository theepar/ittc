
// hamburger
const navMenu = document.getElementById('nav-menu'),
    navToggle = document.getElementById('nav-toggle');
let lastScrollY = 0;

if (navToggle) {
    navToggle.addEventListener('click', (e) => {
        if (navToggle.tagName === 'A') {
            e.preventDefault();
        }
        const wasOpen = navMenu.classList.contains('show-menu');
        if (!wasOpen) {
            lastScrollY = window.scrollY;
        }
        navMenu.classList.toggle('show-menu');
        if (!wasOpen) {
            document.body.classList.add('menu-open');
            document.body.style.top = `-${lastScrollY}px`;
            document.body.style.position = 'fixed';
            navMenu.removeAttribute('data-aos');
            navMenu.classList.remove('aos-animate');
            const navList = navMenu.querySelector('.nav__list');
            if (navList) {
                navList.removeAttribute('data-aos');
                navList.classList.remove('aos-animate');
            }
        } else {
            document.body.classList.remove('menu-open');
            document.body.style.position = '';
            document.body.style.top = '';
            window.scrollTo(0, lastScrollY);
            navMenu.removeAttribute('data-aos');
            navMenu.classList.remove('aos-animate');
            const navList = navMenu.querySelector('.nav__list');
            if (navList) {
                navList.removeAttribute('data-aos');
                navList.classList.remove('aos-animate');
            }
        }
        // Ubah ikon
        const icon = navToggle.querySelector('i');
        if (navMenu.classList.contains('show-menu')) {
            icon.classList.remove('bx-menu');
            icon.classList.add('bx-x');
            icon.style.display = 'inline-block';
        } else {
            icon.classList.remove('bx-x');
            icon.classList.add('bx-menu');
            icon.style.display = 'inline-block';
        }
        // Hapus hash dari URL jika ada
        if (window.location.hash === '#') {
            history.replaceState(null, '', window.location.pathname + window.location.search);
        }
    })
}

// Reset status navbar saat halaman dimuat
window.addEventListener('DOMContentLoaded', function () {
    navMenu.classList.remove('show-menu');
    document.body.classList.remove('menu-open');
    const icon = navToggle.querySelector('i');
    icon.classList.remove('bx-x');
    icon.classList.add('bx-menu');
});

// Sembunyikan navbar mobile saat resize ke desktop
window.addEventListener('resize', function () {
    if (window.innerWidth > 576) {
        navMenu.classList.remove('show-menu');
        document.body.classList.remove('menu-open');
        const icon = navToggle.querySelector('i');
        icon.classList.remove('bx-x');
        icon.classList.add('bx-menu');
    }
});

// Animasi header saat discroll
function scrollHeader() {
    const header = document.getElementById('header')
    if (this.scrollY >= 50) header.classList.add('header-scrolled'); else header.classList.remove('header-scrolled')
}
window.addEventListener('scroll', scrollHeader)

// Inisialisasi library animasi AOS
AOS.init({
    duration: 1000,
    once: true,
    offset: 50,
});

// Paksa animasi fade-up untuk mobile
if (window.innerWidth <= 999) {
    document.querySelectorAll('[data-aos]').forEach(function (el) {
        el.setAttribute('data-aos', 'fade-up');
    });
}

// Gerakkan kursor custom dan efek hover
const cursor = document.querySelector('.custom-cursor');
const hoverElements = document.querySelectorAll('label, a, button, .swiper-pagination-bullet, .nav__toggle, h1, h2, h3, img, i, p, .tag, input, textarea, select, [type="submit"]');

if (cursor) {
    window.addEventListener('mousemove', e => {
        // Gerakkan kursor custom ke posisi mouse
        gsap.to(cursor, {
            duration: 0.2,
            x: e.clientX,
            y: e.clientY,
            ease: 'power2.out'
        });
    });

    hoverElements.forEach(el => {
        // Membesarkan kursor saat hover
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('cursor-grow');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('cursor-grow');
        });
    });
}

// Animasi angka statistik dengan efek scaling
function animateStatNumber(el, target, duration = 1200) {
    let startTime = null;
    target = parseInt(target.replace(/\D/g, ''));
    function step(ts) {
        if (!startTime) startTime = ts;
        let progress = Math.min((ts - startTime) / duration, 1);
        let value = Math.floor(progress * target);
        el.textContent = value.toLocaleString() + el.dataset.suffix;
        el.style.transform = 'scale(' + (1 + 0.2 * progress) + ')';
        el.style.transition = 'transform 0.2s';
        if (progress < 1) {
            requestAnimationFrame(step);
        } else {
            el.textContent = el.dataset.display;
            el.style.transform = 'scale(1)';
        }
    }
    requestAnimationFrame(step);
}

// Mulai animasi angka statistik saat DOMContentLoaded
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.stats__number').forEach(function (el) {
        let display = el.textContent.trim();
        let match = display.match(/([\d,.]+)(\D*)/);
        let target = match ? match[1] : '0';
        let suffix = match ? match[2] : '';
        el.dataset.display = display;
        el.dataset.suffix = suffix;
        el.textContent = '0' + suffix;
        animateStatNumber(el, target);
    });
});

// Scroll halus untuk navigasi anchor dan tutup menu
document.querySelectorAll('.nav__link').forEach(function (link) {
    link.addEventListener('click', function (e) {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
            // Hanya handle anchor link
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                // Tutup menu jika terbuka
                navMenu.classList.remove('show-menu');
                document.body.classList.remove('menu-open');
                document.body.style.position = '';
                document.body.style.top = '';
                // Scroll ke section dengan smooth
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// Salin license key ke clipboard dengan feedback
const copyButtons = document.querySelectorAll('.copy-btn');
copyButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetId = button.getAttribute('data-target');
        const licenseKeyElement = document.getElementById(targetId);
        const licenseKey = licenseKeyElement.innerText;

        navigator.clipboard.writeText(licenseKey).then(() => {
            const originalText = button.querySelector('span').innerText;
            button.querySelector('span').innerText = 'Tersalin!';
            button.querySelector('i').className = 'bx bx-check';

            setTimeout(() => {
                button.querySelector('span').innerText = originalText;
                button.querySelector('i').className = 'bx bx-copy';
            }, 2000);
        }).catch(err => {
            console.error('Gagal menyalin: ', err);
        });
    });
});