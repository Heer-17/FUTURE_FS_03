// =============================================
//  FUTURE_FS_03 — Spice Garden Restaurant JS
//  Author: Your Name
// =============================================

/* --- LOADER --- */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 2000);
});

/* --- NAV SCROLL --- */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

/* --- HAMBURGER --- */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* --- MENU TABS --- */
const tabs = document.querySelectorAll('.tab');
const menuItems = document.querySelectorAll('.menu-item');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const cat = tab.dataset.tab;
    menuItems.forEach(item => {
      if (item.dataset.cat === cat) {
        item.style.display = 'flex';
        item.style.animation = 'fadeUp 0.4s ease forwards';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

/* --- SCROLL REVEAL --- */
const reveals = document.querySelectorAll(
  '.section-eyebrow, .section-title, .section-sub, .about-visuals, .about-text, ' +
  '.menu-item, .gallery-item, .testimonial-card, .booking-text, .booking-form, ' +
  '.contact-details, .map-container, .feature, .binfo'
);

reveals.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 70);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

reveals.forEach(el => observer.observe(el));

/* --- BOOKING FORM --- */
const bookingForm = document.getElementById('bookingForm');
const bookingStatus = document.getElementById('bookingStatus');

if (bookingForm) {
  // Set minimum date to today
  const dateInput = bookingForm.querySelector('input[type="date"]');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const submitBtn = bookingForm.querySelector('button[type="submit"]');
    const original = submitBtn.innerHTML;

    submitBtn.innerHTML = 'Confirming...';
    submitBtn.disabled = true;

    // Simulate submission (replace with actual backend/Formspree)
    setTimeout(() => {
      bookingStatus.className = 'form-status success';
      bookingStatus.innerHTML = '✅ Table reserved! We\'ll call you to confirm shortly.';
      bookingForm.reset();
      submitBtn.innerHTML = original;
      submitBtn.disabled = false;
      setTimeout(() => { bookingStatus.className = 'form-status'; }, 6000);
    }, 1500);
  });
}

/* --- ACTIVE NAV HIGHLIGHT --- */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 200) current = section.id;
  });
  navLinks.forEach(link => {
    const isActive = link.getAttribute('href') === `#${current}`;
    link.style.color = isActive ? 'var(--gold)' : '';
  });
});
