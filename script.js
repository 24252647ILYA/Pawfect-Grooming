document.addEventListener('DOMContentLoaded', function () {

  // Mobile nav
  var toggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open);
    });
    navLinks.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        navLinks.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('click', function (e) {
      if (!toggle.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('open');
        toggle.classList.remove('open');
      }
    });
  }

  // Pricing tab switcher
  window.switchTab = function (tab, btn) {
    document.querySelectorAll('.price-grid').forEach(function (g) {
      g.classList.add('hidden');
    });
    document.querySelectorAll('.tab-btn').forEach(function (b) {
      b.classList.remove('active');
    });
    var target = document.getElementById(tab);
    if (target) target.classList.remove('hidden');
    if (btn) btn.classList.add('active');
  };

  // Min date
  var dateInput = document.getElementById('date');
  if (dateInput) {
    var d = new Date();
    d.setDate(d.getDate() + 1);
    dateInput.min = d.toISOString().split('T')[0];
  }

  // Form submit
  var form = document.getElementById('bookingForm');
  var success = document.getElementById('formSuccess');
  if (form && success) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fields = form.querySelectorAll('[required]');
      var valid = true;
      fields.forEach(function (f) {
        if (!f.value.trim()) {
          f.style.borderColor = '#c07070';
          valid = false;
        } else {
          f.style.borderColor = '';
        }
      });
      if (!valid) return;
      var btn = form.querySelector('.btn-submit');
      btn.textContent = 'Booking...';
      btn.disabled = true;
      setTimeout(function () {
        success.hidden = false;
        form.reset();
        btn.textContent = 'Book my appointment 🐾';
        btn.disabled = false;
        success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 800);
    });
    form.querySelectorAll('input, select, textarea').forEach(function (f) {
      f.addEventListener('input', function () { f.style.borderColor = ''; });
    });
  }

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - 72, behavior: 'smooth' });
      }
    });
  });

  // Fade-in on scroll
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.service-card, .price-card, .review-card, .why-item, .gallery-item').forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(18px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });

});
