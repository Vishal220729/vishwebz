// Original site interactions; called once after React renders the page.
export default function initSite() {
/* =========================================================================
   vishwebz — Smooth Motion & Interactive UI Engine
   Zero-dependency vanilla JS · rAF-throttled · Touch & Reduced-Motion safe
   ========================================================================= */
  'use strict';

  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasFinePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // -----------------------------------------------------------------------
  // 0. Cinematic Intro Splash Screen (Home page)
  // -----------------------------------------------------------------------
  var introEl = document.getElementById('intro-screen');
  if (introEl) {
    var skipIntro = document.documentElement.classList.contains('no-intro') || prefersReduced;
    if (skipIntro) {
      introEl.classList.add('is-done');
      document.body.classList.remove('intro-active');
    } else {
      var introClosed = false;
      var finishIntro = function () {
        if (introClosed) return;
        introClosed = true;
        introEl.classList.add('is-leaving');
        // Start hero animations as curtain glides away
        setTimeout(function () {
          document.body.classList.remove('intro-active');
        }, 280);
        setTimeout(function () {
          introEl.classList.add('is-done');
          introEl.removeAttribute('role');
        }, 950);
      };

      var introTimer = setTimeout(finishIntro, 2650);
      var skipBtn = document.getElementById('intro-skip');
      if (skipBtn) {
        skipBtn.addEventListener('click', function () {
          clearTimeout(introTimer);
          finishIntro();
        });
      }
      document.addEventListener('keydown', function onIntroEsc(ev) {
        if (ev.key === 'Escape' && !introClosed) {
          clearTimeout(introTimer);
          finishIntro();
          document.removeEventListener('keydown', onIntroEsc);
        }
      });
    }
  }

  // -----------------------------------------------------------------------
  // 1. Page Entry & Smooth Cross-Page Transitions
  // -----------------------------------------------------------------------
  document.body.classList.add('page-ready');

  var transitionEl = document.createElement('div');
  transitionEl.className = 'page-transition';
  transitionEl.setAttribute('aria-hidden', 'true');
  document.body.appendChild(transitionEl);

  window.addEventListener('pageshow', function (ev) {
    if (ev.persisted) transitionEl.classList.remove('active');
  });

  if (!prefersReduced) {
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href]');
      if (!a) return;
      var href = a.getAttribute('href');
      if (
        !href ||
        href.charAt(0) === '#' ||
        href.indexOf('mailto:') === 0 ||
        href.indexOf('tel:') === 0 ||
        href.indexOf('http') === 0 ||
        a.target === '_blank' ||
        e.metaKey || e.ctrlKey || e.shiftKey || e.altKey ||
        a.hasAttribute('data-legal')
      ) return;

      // Skip same-page hash navigation
      var targetUrl = new URL(a.href, window.location.href);
      if (targetUrl.pathname === window.location.pathname && targetUrl.hash) return;
      if (targetUrl.origin !== window.location.origin) return;

      // Skip splash intro when navigating back to Home from another internal page
      try {
        if (targetUrl.pathname.endsWith('index.html') || targetUrl.pathname.endsWith('/')) {
          if (window.location.pathname !== targetUrl.pathname) {
            sessionStorage.setItem('vz_skip_intro', '1');
          }
        }
      } catch (err) {}

      e.preventDefault();
      transitionEl.classList.add('active');
      setTimeout(function () {
        window.location.href = a.href;
      }, 240);
    });
  }

  // -----------------------------------------------------------------------
  // 2. Scroll Progress Bar + Header Glass State + Back-to-Top Progress Ring
  // -----------------------------------------------------------------------
  var progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  progressBar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progressBar);

  var header = document.querySelector('.site-header');
  var waLink = document.querySelector('.wa');
  var backTopBtn = null;
  var ringFg = null;
  var CIRC = 2 * Math.PI * 21; // r = 21

  if (waLink) {
    var stack = document.createElement('div');
    stack.className = 'fab-stack';
    waLink.parentNode.insertBefore(stack, waLink);

    backTopBtn = document.createElement('button');
    backTopBtn.className = 'back-top';
    backTopBtn.type = 'button';
    backTopBtn.setAttribute('aria-label', 'Back to top');
    backTopBtn.innerHTML =
      '<svg class="ring-svg" viewBox="0 0 48 48" aria-hidden="true">' +
      '<circle class="bg" cx="24" cy="24" r="21"></circle>' +
      '<circle class="fg" cx="24" cy="24" r="21" stroke-dasharray="' + CIRC.toFixed(2) + '" stroke-dashoffset="' + CIRC.toFixed(2) + '"></circle>' +
      '</svg><span class="up-arrow" aria-hidden="true">↑</span>';
    ringFg = backTopBtn.querySelector('.fg');

    backTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    });

    stack.appendChild(backTopBtn);
    stack.appendChild(waLink);
  }

  var ticking = false;
  function updateScrollUI() {
    var y = window.scrollY || window.pageYOffset;
    var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    var p = Math.min(Math.max(y / maxScroll, 0), 1);

    if (header) header.classList.toggle('scrolled', y > 12);
    progressBar.style.transform = 'scaleX(' + p.toFixed(4) + ')';

    if (backTopBtn && ringFg) {
      backTopBtn.classList.toggle('show', y > 320);
      ringFg.style.strokeDashoffset = (CIRC * (1 - p)).toFixed(2);
    }
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      requestAnimationFrame(updateScrollUI);
      ticking = true;
    }
  }, { passive: true });
  window.addEventListener('resize', updateScrollUI, { passive: true });
  updateScrollUI();

  // -----------------------------------------------------------------------
  // 3. Mobile Drawer Navigation with Backdrop & Keyboard Support
  // -----------------------------------------------------------------------
  var burger = document.querySelector('.burger');
  var menu = document.querySelector('.menu');
  var backdrop = document.createElement('div');
  backdrop.className = 'nav-backdrop';
  document.body.appendChild(backdrop);

  function setNav(open) {
    if (!burger || !menu) return;
    menu.classList.toggle('open', open);
    burger.classList.toggle('open', open);
    backdrop.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('nav-open', open);
  }

  if (burger && menu) {
    burger.addEventListener('click', function () {
      setNav(!menu.classList.contains('open'));
    });
    backdrop.addEventListener('click', function () { setNav(false); });
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setNav(false); });
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 860 && menu.classList.contains('open')) setNav(false);
    }, { passive: true });
  }

  // -----------------------------------------------------------------------
  // 4. Toast Notification Helper
  // -----------------------------------------------------------------------
  var toastEl = document.createElement('div');
  toastEl.className = 'toast';
  toastEl.setAttribute('role', 'status');
  toastEl.setAttribute('aria-live', 'polite');
  document.body.appendChild(toastEl);
  var toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('show');
    }, 2800);
  }

  // -----------------------------------------------------------------------
  // 5. Scroll Reveal (IntersectionObserver)
  // -----------------------------------------------------------------------
  var revealEls = document.querySelectorAll('.reveal, .steps');
  if ('IntersectionObserver' in window && !prefersReduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  // -----------------------------------------------------------------------
  // 6. Smooth Eased Number Counters
  // -----------------------------------------------------------------------
  var countEls = document.querySelectorAll('[data-count]');
  function animateCount(el) {
    var end = parseInt(el.dataset.count, 10) || 0;
    var suffix = el.dataset.suffix || '';
    if (prefersReduced) {
      el.textContent = end + suffix;
      return;
    }
    var dur = 1600;
    var t0 = null;
    function tick(now) {
      if (!t0) t0 = now;
      var p = Math.min((now - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 4); // quartic ease-out
      el.textContent = Math.floor(end * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = end + suffix;
    }
    requestAnimationFrame(tick);
  }

  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.45 });
    countEls.forEach(function (el) { cio.observe(el); });
  } else {
    countEls.forEach(animateCount);
  }

  // -----------------------------------------------------------------------
  // 7. Magnetic Buttons & 3D Tilt Spotlight Cards (Desktop Fine Pointer)
  // -----------------------------------------------------------------------
  if (hasFinePointer && !prefersReduced) {
    document.querySelectorAll('.btn').forEach(function (btn) {
      btn.addEventListener('pointermove', function (e) {
        var r = btn.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
        var dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
        btn.style.setProperty('--bx', dx.toFixed(2) + 'px');
        btn.style.setProperty('--by', dy.toFixed(2) + 'px');
      });
      btn.addEventListener('pointerleave', function () {
        btn.style.setProperty('--bx', '0px');
        btn.style.setProperty('--by', '0px');
      });
    });

    document.querySelectorAll('.tilt-card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        var ry = (px - 0.5) * 6;
        var rx = (0.5 - py) * 6;
        card.style.setProperty('--rx', rx.toFixed(2) + 'deg');
        card.style.setProperty('--ry', ry.toFixed(2) + 'deg');
        card.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
      });
      card.addEventListener('pointerleave', function () {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });

    // Subtle parallax on Hero Orbit
    var hero = document.querySelector('.hero');
    var orbit = document.querySelector('.orbit');
    if (hero && orbit) {
      hero.addEventListener('pointermove', function (e) {
        var r = hero.getBoundingClientRect();
        var mx = ((e.clientX - r.left) / r.width - 0.5) * 20;
        var my = ((e.clientY - r.top) / r.height - 0.5) * 16;
        orbit.style.setProperty('--mx', mx.toFixed(2) + 'px');
        orbit.style.setProperty('--my', my.toFixed(2) + 'px');
      });
      hero.addEventListener('pointerleave', function () {
        orbit.style.setProperty('--mx', '0px');
        orbit.style.setProperty('--my', '0px');
      });
    }
  }

  // -----------------------------------------------------------------------
  // 8. Smooth FAQ Accordion Upgrade (native <details> -> grid-rows animate)
  // -----------------------------------------------------------------------
  document.querySelectorAll('.faq').forEach(function (faq) {
    var detailsList = faq.querySelectorAll('details');
    if (!detailsList.length) return;
    detailsList.forEach(function (det, idx) {
      var sum = det.querySelector('summary');
      var body = det.querySelector('p');
      if (!sum || !body) return;

      var item = document.createElement('div');
      item.className = 'faq-item' + (idx === 0 ? ' open' : '');

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'faq-btn';
      btn.setAttribute('aria-expanded', idx === 0 ? 'true' : 'false');
      btn.innerHTML = '<span>' + sum.textContent + '</span><span class="faq-icon" aria-hidden="true">+</span>';

      var panel = document.createElement('div');
      panel.className = 'faq-panel';
      var inner = document.createElement('div');
      inner.appendChild(body.cloneNode(true));
      panel.appendChild(inner);

      btn.addEventListener('click', function () {
        var isOpen = item.classList.contains('open');
        // Close siblings for clean rhythm
        faq.querySelectorAll('.faq-item.open').forEach(function (other) {
          other.classList.remove('open');
          var ob = other.querySelector('.faq-btn');
          if (ob) ob.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });

      item.appendChild(btn);
      item.appendChild(panel);
      det.replaceWith(item);
    });
  });

  // -----------------------------------------------------------------------
  // 9. Animated Portfolio Filter & Case Study Lightbox Modal
  // -----------------------------------------------------------------------
  var filterBtns = document.querySelectorAll('.filters button');
  var workCards = document.querySelectorAll('.work');

  if (filterBtns.length && workCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (x) {
          x.classList.remove('on');
          x.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('on');
        btn.setAttribute('aria-pressed', 'true');

        var f = btn.dataset.filter;
        workCards.forEach(function (card) {
          var show = f === 'all' || card.dataset.cat === f;
          if (show) {
            card.classList.remove('hide');
            requestAnimationFrame(function () {
              card.classList.remove('filtering-out');
              card.classList.add('in');
            });
          } else {
            card.classList.add('filtering-out');
            setTimeout(function () {
              if (card.classList.contains('filtering-out')) {
                card.classList.add('hide');
              }
            }, prefersReduced ? 0 : 280);
          }
        });
      });
    });
  }

  // Shared Modal System
  var modal = document.createElement('div');
  modal.className = 'modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.innerHTML =
    '<div class="modal-backdrop"></div>' +
    '<div class="modal-dialog">' +
    '<button class="modal-close" type="button" aria-label="Close modal">×</button>' +
    '<div class="modal-content"></div>' +
    '</div>';
  document.body.appendChild(modal);

  var modalContent = modal.querySelector('.modal-content');
  var modalCloseBtn = modal.querySelector('.modal-close');
  var modalBackdrop = modal.querySelector('.modal-backdrop');
  var lastFocused = null;

  function openModal(html) {
    lastFocused = document.activeElement;
    modalContent.innerHTML = html;
    modal.classList.add('open');
    document.body.classList.add('modal-open');
    modalCloseBtn.focus();
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.classList.remove('modal-open');
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  modalCloseBtn.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (modal.classList.contains('open')) closeModal();
      else if (menu && menu.classList.contains('open')) setNav(false);
    }
  });

  // Extra case study details keyed by project title
  var CASE_STUDIES = {
    FitTrack: {
      stack: ['Flutter', 'Firebase', 'Node.js', 'Push Alerts'],
      summary: 'Built for a multi-branch gym chain to replace spreadsheets and WhatsApp check-ins with live workout logs, personalized diet plans, trainer chat, and weekly progress rings.'
    },
    ShopEase: {
      stack: ['Next.js', 'Node.js', 'PostgreSQL', 'Razorpay'],
      summary: 'A fast multi-vendor marketplace featuring real-time inventory sync, vendor payout dashboards, smart coupons, and a streamlined mobile checkout that lifted Q1 revenue by 38%.'
    },
    SupportBot: {
      stack: ['OpenAI', 'LangChain', 'WhatsApp API', 'n8n'],
      summary: 'An always-on AI assistant trained on the client’s order database and help docs. Answers tracking, refund, and product queries instantly in plain language with seamless staff handoff.'
    },
    BookMyClinic: {
      stack: ['Figma', 'User Research', 'Design System', 'Maze'],
      summary: 'Complete UX redesign focused on accessibility for older patients. Simplified booking down to 3 calm taps with clear doctor availability and automatic SMS reminders.'
    },
    DeliverNow: {
      stack: ['React Native', 'Google Maps', 'Socket.io', 'AWS'],
      summary: 'Three synchronized products—customer app, driver app, and dispatch panel—giving customers live courier tracking and shaving 18% off average delivery times.'
    },
    FleetBoard: {
      stack: ['React', 'Node.js', 'PostgreSQL', 'Chart.js'],
      summary: 'Unified logistics command dashboard tracking vehicles, driver logs, fuel efficiency, and maintenance alerts in real time—helping cut fuel spend by 12%.'
    },
    InvoiceFlow: {
      stack: ['Python', 'OCR AI', 'OpenAI', 'ERP Sync'],
      summary: 'Automated pipeline that reads incoming PDF and photo supplier invoices, validates GST fields, matches vendors, and posts clean entries to accounting software automatically.'
    },
    LearnHub: {
      stack: ['Figma', 'FigJam', 'Design Tokens', 'Lottie'],
      summary: 'Scalable web and mobile design system built for an online academy, pairing distraction-free video lessons with circular progress tracking that boosted completion by 27%.'
    },
    PayWallet: {
      stack: ['Flutter', 'UPI SDK', 'Spring Boot', 'Biometrics'],
      summary: 'Secure digital wallet and bill payment experience with instant UPI transfers, cashback rewards, and bank-grade encryption—processing 50,000+ transactions in month one.'
    }
  };

  workCards.forEach(function (card) {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    var shot = card.querySelector('.shot');
    if (shot && !shot.querySelector('.shot-badge')) {
      var badge = document.createElement('span');
      badge.className = 'shot-badge';
      badge.textContent = 'View case study →';
      shot.appendChild(badge);
    }

    function showCase() {
      var title = (card.querySelector('h3') || {}).textContent || 'Project';
      var tag = (card.querySelector('.tag') || {}).textContent || '';
      var desc = (card.querySelector('p') || {}).textContent || '';
      var metric = (card.querySelector('.metric') || {}).textContent || '';
      var img = card.querySelector('img');
      var info = CASE_STUDIES[title.trim()] || {
        stack: ['Design', 'Development', 'Cloud'],
        summary: desc
      };
      var chips = info.stack.map(function (t) { return '<span>' + t + '</span>'; }).join('');

      openModal(
        '<div class="modal-media"><img src="' + (img ? img.getAttribute('src') : '') + '" alt="' + title + ' preview"></div>' +
        '<div class="modal-body">' +
        '<span class="tag">' + tag + '</span>' +
        '<h3>' + title + '</h3>' +
        '<p>' + info.summary + '</p>' +
        '<div class="modal-stats">Impact: ' + metric + '</div>' +
        '<div class="deliver"><h4>Technology &amp; Scope</h4><div class="chips">' + chips + '</div></div>' +
        '<div class="modal-actions">' +
        '<a class="btn" href="contact.html">Build something similar <span class="arr">→</span></a>' +
        '<a class="btn ghost" href="https://wa.me/919876543210?text=' + encodeURIComponent('Hi vishwebz! I saw the ' + title + ' project and want to build something similar.') + '" target="_blank" rel="noopener">Discuss on WhatsApp</a>' +
        '</div></div>'
      );
    }

    card.addEventListener('click', showCase);
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        showCase();
      }
    });
  });

  // -----------------------------------------------------------------------
  // 10. Legal Modals (Terms & Privacy) — Zero dead footer links
  // -----------------------------------------------------------------------
  var LEGAL = {
    terms: {
      title: 'Terms of Service',
      body: '<p>Projects delivered by vishwebz are governed by a written scope, fixed milestone quote, and mutually agreed timeline. Upon final payment, full ownership of custom source code, design files, and cloud accounts transfers to the client.</p>' +
        '<p style="margin-top:12px">Sample client names, team portraits, metrics, and contact details on this preview website are placeholder content and should be updated with verified business details prior to launch.</p>'
    },
    privacy: {
      title: 'Privacy Policy',
      body: '<p>We respect your privacy. Information submitted through our contact form is used solely to reply to your project enquiry and is never sold or shared with third parties.</p>' +
        '<p style="margin-top:12px">In this static preview, the contact form prepares a draft email inside your own mail app or opens WhatsApp directly—no personal data is stored on external servers.</p>'
    }
  };

  document.querySelectorAll('[data-legal]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var key = link.dataset.legal;
      var doc = LEGAL[key];
      if (!doc) return;
      openModal(
        '<div class="modal-body" style="padding-top:34px">' +
        '<span class="tag">vishwebz Legal</span>' +
        '<h3>' + doc.title + '</h3>' +
        doc.body +
        '<div class="modal-actions"><button class="btn sm" type="button" id="modal-ok">Got it</button></div>' +
        '</div>'
      );
      var okBtn = document.getElementById('modal-ok');
      if (okBtn) okBtn.addEventListener('click', closeModal);
    });
  });

  // -----------------------------------------------------------------------
  // 11. Contact Form Validation + WhatsApp Quick Send + Copy Email
  // -----------------------------------------------------------------------
  var form = document.getElementById('contact-form');
  if (form) {
    var msgBox = form.querySelector('.form-msg');
    var waSendBtn = document.getElementById('send-wa');

    function getEnquiryData() {
      var d = new FormData(form);
      return {
        name: (d.get('name') || '').trim(),
        phone: (d.get('phone') || '').trim(),
        email: (d.get('email') || '').trim(),
        service: (d.get('service') || '').trim(),
        message: (d.get('message') || '').trim()
      };
    }

    function validate(data) {
      form.querySelectorAll('.err').forEach(function (el) { el.classList.remove('err'); });
      var ok = true;
      if (!data.name) { form.elements.name.classList.add('err'); ok = false; }
      if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) { form.elements.email.classList.add('err'); ok = false; }
      if (!data.message || data.message.length < 8) { form.elements.message.classList.add('err'); ok = false; }
      return ok;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = getEnquiryData();
      if (!validate(data)) {
        msgBox.textContent = 'Please enter your name, a valid email, and a brief note about your project.';
        msgBox.classList.add('show', 'error');
        return;
      }
      var body =
        'Name: ' + data.name + '\n' +
        'Phone: ' + (data.phone || 'Not provided') + '\n' +
        'Email: ' + data.email + '\n' +
        'Service: ' + data.service + '\n\n' +
        data.message;

      msgBox.classList.remove('error');
      msgBox.textContent = 'Great! Your email app is opening with the enquiry ready to send.';
      msgBox.classList.add('show');
      showToast('Opening email draft…');

      window.location.href =
        'mailto:hello@vishwebz.com?subject=' +
        encodeURIComponent('New project enquiry from ' + data.name) +
        '&body=' + encodeURIComponent(body);
    });

    if (waSendBtn) {
      waSendBtn.addEventListener('click', function () {
        var data = getEnquiryData();
        var text =
          'Hi vishwebz!\n' +
          (data.name ? 'Name: ' + data.name + '\n' : '') +
          'Service: ' + (data.service || 'General enquiry') + '\n' +
          (data.message ? '\n' + data.message : 'I would like to discuss a new project.');
        window.open('https://wa.me/919876543210?text=' + encodeURIComponent(text), '_blank', 'noopener');
        showToast('Opening WhatsApp chat…');
      });
    }
  }

  var copyEmailBtn = document.querySelector('.copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', function () {
      var email = copyEmailBtn.dataset.email || 'hello@vishwebz.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          showToast('Email copied: ' + email);
          copyEmailBtn.textContent = '✓ Copied';
          setTimeout(function () { copyEmailBtn.textContent = 'Copy email'; }, 2000);
        });
      } else {
        showToast(email);
      }
    });
  }

}
