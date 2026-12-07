// =====================================================================
// Duct Care Squad - shared site JS
// Each page sets <body data-wa="..." data-region="..."> so one script
// serves every regional page.
// =====================================================================

var DCS = {
  wa: document.body.getAttribute('data-wa'),
  region: document.body.getAttribute('data-region')
};

// ===== Smooth scroll (CSS scroll-padding handles the sticky nav) =====
function scrollToSection(id) {
  var el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (id === 'booking') {
    setTimeout(function () {
      var f = document.getElementById('fname');
      if (f) f.focus({ preventScroll: true });
    }, 600);
  }
}

// ===== Mobile side menu =====
function openSM() {
  document.getElementById('sidemenu').classList.add('open');
  document.getElementById('overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeSM() {
  document.getElementById('sidemenu').classList.remove('open');
  document.getElementById('overlay').classList.remove('open');
  document.body.style.overflow = '';
}
// Close the menu first, then scroll, so the menu always closes.
function navigateMobile(id) {
  closeSM();
  setTimeout(function () { scrollToSection(id); }, 320);
}

// ===== Booking form -> WhatsApp handoff =====
function handleBook() {
  var name = document.getElementById('fname').value.trim();
  var phone = document.getElementById('fphone').value.trim();
  var email = document.getElementById('femail').value.trim();
  var service = document.getElementById('fservice').value;
  var date = document.getElementById('fdate').value;
  var notes = document.getElementById('fnotes').value.trim() || 'None provided';
  var msgBox = document.getElementById('formMsg');

  if (!name || !phone || !email || !service || !date) {
    msgBox.textContent = 'Please fill out every field and pick at least one cleaning service.';
    return;
  }
  msgBox.textContent = '';

  var message =
    '- *NEW APPOINTMENT REQUEST* \n\n' +
    '-  *Customer Name:* ' + name + '\n' +
    '-  *Phone Number:* ' + phone + '\n' +
    '-  *Email:* ' + email + '\n' +
    '-  *Service Needed:* ' + service + '\n' +
    '-  *Preferred Date:* ' + date + '\n' +
    '-  *Area:* ' + DCS.region + '\n\n' +
    '-  *Additional Notes:* \n' + notes;

  window.open('https://wa.me/' + DCS.wa + '?text=' + encodeURIComponent(message), '_blank');
}

// ===== Multi-select service chips =====
function toggleChip(chip) {
  var on = chip.classList.toggle('active');
  chip.setAttribute('aria-pressed', on ? 'true' : 'false');
  var vals = Array.prototype.map.call(
    document.querySelectorAll('.ms-card-chip.active'),
    function (c) { return c.getAttribute('data-value'); }
  );
  document.getElementById('fservice').value = vals.join(', ');
}

// ===== Date picker: no past dates =====
(function () {
  var d = document.getElementById('fdate');
  if (!d) return;
  var t = new Date();
  var m = ('0' + (t.getMonth() + 1)).slice(-2), day = ('0' + t.getDate()).slice(-2);
  d.min = t.getFullYear() + '-' + m + '-' + day;
})();

// ===== Scroll reveal =====
(function () {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.anim-fade,.anim-pop,.reveal').forEach(function (el) { el.classList.add('vis', 'show'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('vis', 'show'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.anim-fade,.anim-pop,.reveal').forEach(function (el) { io.observe(el); });
})();

// ===== Region dropdown (desktop nav) =====
(function () {
  var dd = document.getElementById('locDropdown');
  if (!dd) return;
  var btn = dd.querySelector('.loc-toggle');
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    var open = dd.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('click', function (e) {
    if (!dd.contains(e.target)) { dd.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      dd.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); closeSM(); closePopup();
    }
  });
})();

// ===== Region popup: once per browser session, Ontario (home) page only =====
function closePopup() {
  try { sessionStorage.setItem('locationSelected', '1'); } catch (e) {}
  document.documentElement.classList.remove('modal-open');
  document.body.classList.remove('modal-open');
  var bd = document.getElementById('loc-backdrop');
  if (!bd) return;
  bd.style.animation = 'fadeOutBackdrop .25s ease forwards';
  var modal = document.getElementById('loc-modal');
  if (modal) modal.style.animation = 'slideDownModal .25s cubic-bezier(.4,0,.2,1) forwards';
  setTimeout(function () { if (bd.parentNode) bd.parentNode.removeChild(bd); }, 260);
}
function handleBackdropClick(e) {
  if (e.target === document.getElementById('loc-backdrop')) closePopup();
}
function rememberRegion() {
  try { sessionStorage.setItem('locationSelected', '1'); } catch (e) {}
}
(function () {
  var bd = document.getElementById('loc-backdrop');
  if (!bd) return;
  var seen = false;
  try { seen = !!sessionStorage.getItem('locationSelected'); } catch (e) {}
  if (seen) { bd.parentNode.removeChild(bd); return; }
  bd.style.display = 'flex';
  bd.style.animation = 'fadeInBackdrop .35s ease';
  document.documentElement.classList.add('modal-open');
  document.body.classList.add('modal-open');
})();

// ===== Customer reviews (filled from assets/reviews.js) =====
(function () {
  var host = document.getElementById('reviewsHost');
  if (!host) return;
  var all = (window.DCS_REVIEWS || []).filter(function (r) {
    return r && r.name && r.text && (!r.region || r.region === DCS.region);
  });
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function initials(n) { return n.split(/\s+/).map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase(); }
  function card(r) {
    return '<article class="rev-card">' +
      '<div class="rev-head"><div class="rev-avatar" aria-hidden="true">' + esc(initials(r.name)) + '</div>' +
      '<div><h3>' + esc(r.name) + '</h3><div class="rev-loc">' + esc(r.location || '') + '</div></div>' +
      (r.service ? '<span class="rev-tag">' + esc(r.service) + '</span>' : '') + '</div>' +
      '<div class="stars" aria-label="5 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>' +
      (r.quote ? '<p class="rev-quote">&ldquo;' + esc(r.quote) + '&rdquo;</p>' : '') +
      '<p class="rev-text">' + esc(r.text) + '</p></article>';
  }
  if (!all.length) return; // keep the server-rendered "be our first review" card
  if (all.length < 6) {
    host.className = 'rev-grid';
    host.innerHTML = all.map(card).join('');
    return;
  }
  var cols = [[], [], []];
  all.forEach(function (r, i) { cols[i % 3].push(r); });
  host.className = 'rev-marquee';
  host.innerHTML = cols.map(function (c) {
    var html = c.map(card).join('');
    return '<div class="rev-col">' + html + html + '</div>';
  }).join('');
})();
