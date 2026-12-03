// ===== CUSTOM CURSOR =====
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');

let mx = 0, my = 0, fx = 0, fy = 0;

document.addEventListener('mousemove', (e) => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
});

(function animateFollower() {
  fx += (mx - fx) * 0.12;
  fy += (my - fy) * 0.12;
  follower.style.left = fx + 'px';
  follower.style.top = fy + 'px';
  requestAnimationFrame(animateFollower);
})();

document.querySelectorAll('a, button, .project-card, .stat-card, .contact-item').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width = '20px';
    cursor.style.height = '20px';
    cursor.style.background = '#ff6b35';
    follower.style.width = '50px';
    follower.style.height = '50px';
    follower.style.borderColor = '#ff6b35';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width = '10px';
    cursor.style.height = '10px';
    follower.style.width = '30px';
    follower.style.height = '30px';
    follower.style.borderColor = '#ff6b35';
  });
});

// ===== NAV SCROLL =====
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ===== HERO ROLE CYCLING =====
const roles = document.querySelectorAll('.role');
let currentRole = 0;
setInterval(() => {
  roles[currentRole].classList.remove('active');
  currentRole = (currentRole + 1) % roles.length;
  roles[currentRole].classList.add('active');
}, 2000);

// ===== SCROLL ANIMATIONS (Intersection Observer) =====
const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -50px 0px' };

// Animate skill bars on scroll
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.bar-fill').forEach(bar => {
        bar.classList.add('animated');
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.skill-category').forEach(el => skillObserver.observe(el));

// Fade-in on scroll
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      fadeObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.project-card, .stat-card, .contact-item, .skill-category, .about-text, .about-tags').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  fadeObserver.observe(el);
});

// ===== CONTACT FORM (with backend API call) =====
const form = document.getElementById('contactForm');
const btnText = document.getElementById('btnText');
const formStatus = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

// Input sanitization
function sanitize(str) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = sanitize(document.getElementById('name').value.trim());
  const email = document.getElementById('email').value.trim();
  const subject = sanitize(document.getElementById('subject').value.trim());
  const message = sanitize(document.getElementById('message').value.trim());

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    formStatus.className = 'form-status error';
    formStatus.textContent = '⚠️ Please enter a valid email address.';
    return;
  }

  submitBtn.disabled = true;
  btnText.textContent = 'Sending... ✈️';
  formStatus.className = 'form-status';
  formStatus.style.display = 'none';

  try {
    // Using formspree.io for secure backend form handling (no server needed)
    // Replace YOUR_FORM_ID with your actual Formspree form ID after signing up at formspree.io
    const response = await fetch('https://formspree.io/f/mnjgbgnd', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ name, email, subject, message })
    });

    if (response.ok) {
      formStatus.className = 'form-status success';
      formStatus.textContent = '✅ Message sent! I\'ll get back to you soon.';
      form.reset();
    } else {
      throw new Error('Server error');
    }
  } catch (err) {
    // Fallback: open email client
    const mailtoLink = `mailto:saisamarthv9754@zohomail.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
    window.location.href = mailtoLink;
    formStatus.className = 'form-status success';
    formStatus.textContent = '📧 Opening your email client...';
  }

  submitBtn.disabled = false;
  btnText.textContent = 'Send Message 🚀';
});

// ===== SMOOTH ACTIVE NAV ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 200) {
      current = section.getAttribute('id');
    }
  });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--accent1)' : '';
  });
});
