/* ==========================================================================
   Manish Kumar Aada — Bootstrap 5 Portfolio Script (Clean Light Theme Only)
   ========================================================================== */

(function () {
  'use strict';

  const cfg = window.PORTFOLIO_CONFIG || {};
  const profile = cfg.profile || {};
  const projects = cfg.projects || [];
  const experience = cfg.experience || [];
  const education = cfg.education || [];

  /* ------------------------------------------------------------------------
     1. Hydrate Profile Contact Details, Links & Optional Avatar
     ------------------------------------------------------------------------ */
  if (profile.avatarUrl) {
    const avatarBox = document.getElementById('heroAvatar');
    if (avatarBox) {
      avatarBox.innerHTML = `<img src="${escapeHtml(profile.avatarUrl)}" alt="${escapeHtml(profile.name)}" />`;
    }
  }

  document.querySelectorAll('[data-email-text]').forEach((el) => {
    el.textContent = profile.email;
  });
  document.querySelectorAll('[data-email-href]').forEach((el) => {
    el.setAttribute('href', `mailto:${profile.email}`);
  });
  document.querySelectorAll('[data-phone-text]').forEach((el) => {
    el.textContent = profile.phone || '';
  });
  document.querySelectorAll('[data-phone-href]').forEach((el) => {
    el.setAttribute('href', profile.phoneHref || `tel:${profile.phone || ''}`);
  });
  document.querySelectorAll('[data-whatsapp-href]').forEach((el) => {
    el.setAttribute('href', profile.whatsapp || '#');
  });
  document.querySelectorAll('[data-location-text]').forEach((el) => {
    el.textContent = profile.location;
  });
  document.querySelectorAll('[data-github-href]').forEach((el) => {
    el.setAttribute('href', profile.github);
  });
  document.querySelectorAll('[data-linkedin-href]').forEach((el) => {
    el.setAttribute('href', profile.linkedin);
  });

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* Live IST Clock */
  const clockEl = document.getElementById('istClock');
  function updateClock() {
    if (!clockEl) return;
    try {
      const now = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }).format(new Date());
      clockEl.textContent = `IST · ${now}`;
    } catch {
      clockEl.textContent = 'IST · Active';
    }
  }
  updateClock();
  setInterval(updateClock, 30000);

  /* ------------------------------------------------------------------------
     2. Navbar Collapse Auto-Close (Mobile) + Active Link + Back To Top
     ------------------------------------------------------------------------ */
  const navCollapseEl = document.getElementById('mainNav');
  const navLinks = document.querySelectorAll('#mainNav .nav-link[href^="#"]');
  const sections = document.querySelectorAll('main section[id]');
  const backToTop = document.getElementById('backToTop');

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navCollapseEl && navCollapseEl.classList.contains('show') && window.bootstrap) {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapseEl) || new bootstrap.Collapse(navCollapseEl, { toggle: false });
        bsCollapse.hide();
      }
    });
  });

  function onScroll() {
    const y = window.scrollY;
    if (backToTop) backToTop.classList.toggle('show', y > 420);

    let current = '';
    sections.forEach((sec) => {
      if (y >= sec.offsetTop - 130) current = sec.getAttribute('id');
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     3. Subtle Role Switcher
     ------------------------------------------------------------------------ */
  const typingEl = document.getElementById('typingRole');
  const roles = cfg.typingRoles || ['PHP / Laravel Full-Stack Developer'];
  let roleIdx = 0;

  if (typingEl && roles.length > 1) {
    typingEl.textContent = roles[0];
    setInterval(() => {
      roleIdx = (roleIdx + 1) % roles.length;
      typingEl.textContent = roles[roleIdx];
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     4. Render Projects Grid + Filter Buttons
     ------------------------------------------------------------------------ */
  const projectsGrid = document.getElementById('projectsGrid');
  const filterBtns = document.querySelectorAll('[data-filter]');

  function renderProjects(filter = 'all') {
    if (!projectsGrid) return;
    const list =
      filter === 'all'
        ? projects
        : projects.filter((p) => (p.categories || []).includes(filter));

    projectsGrid.innerHTML = list
      .map(
        (p, idx) => `
      <div class="col-12 col-md-6 col-lg-4 d-flex">
        <article class="clean-card d-flex flex-column w-100 h-100">
          <div class="project-thumb">
            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)} preview" loading="lazy" />
            <span class="project-badge">${escapeHtml(p.category)}</span>
          </div>
          <div class="p-3 p-sm-4 d-flex flex-column flex-grow-1">
            <div class="d-flex justify-content-between align-items-center small text-secondary font-mono-code mb-2">
              <span>PROJECT 0${projects.indexOf(p) + 1}</span>
              <span>${escapeHtml(p.year)}</span>
            </div>
            <h3 class="h5 fw-bold mb-2">${escapeHtml(p.title)}</h3>
            <p class="text-secondary small mb-3">${escapeHtml(p.shortDesc)}</p>
            <div class="d-flex flex-wrap gap-1 mt-auto mb-3">
              ${p.stack.slice(0, 4).map((t) => `<span class="badge text-bg-light border text-secondary fw-medium">${escapeHtml(t)}</span>`).join('')}
            </div>
            <div class="pt-3 border-top d-flex justify-content-between align-items-center">
              <button type="button" class="btn btn-sm btn-outline-brand" data-open-project="${escapeHtml(p.id)}">
                View Details
              </button>
              <div class="d-flex gap-2">
                <a href="${escapeHtml(p.repoUrl)}" class="btn btn-sm btn-light border" ${p.repoUrl !== '#' ? 'target="_blank" rel="noopener"' : 'data-placeholder-link="GitHub repository URL"'} title="Source Code">
                  Code
                </a>
                <a href="${escapeHtml(p.liveUrl)}" class="btn btn-sm btn-light border" ${p.liveUrl !== '#' ? 'target="_blank" rel="noopener"' : 'data-placeholder-link="Live demo URL"'} title="Live Demo">
                  Live
                </a>
              </div>
            </div>
          </div>
        </article>
      </div>`
      )
      .join('');
  }

  renderProjects('all');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('active', 'btn-brand');
        b.classList.add('btn-outline-secondary');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.remove('btn-outline-secondary');
      btn.classList.add('active', 'btn-brand');
      btn.setAttribute('aria-pressed', 'true');
      renderProjects(btn.dataset.filter || 'all');
    });
  });

  /* ------------------------------------------------------------------------
     5. Render Work Experience Timeline (All 6 Companies)
     ------------------------------------------------------------------------ */
  const timelineEl = document.getElementById('experienceTimeline');
  if (timelineEl) {
    timelineEl.innerHTML = experience
      .map(
        (item) => `
      <div class="timeline-item">
        <span class="timeline-dot" aria-hidden="true"></span>
        <div class="clean-card p-3 p-sm-4">
          <div class="d-flex flex-column flex-sm-row justify-content-between align-items-sm-start gap-2 mb-2">
            <div>
              <h3 class="h5 fw-bold mb-1">${escapeHtml(item.role)}</h3>
              <div class="text-brand fw-semibold small">${escapeHtml(item.company)}</div>
            </div>
            <span class="badge bg-brand-soft text-brand border border-success-subtle align-self-start font-mono-code">${escapeHtml(item.period)}</span>
          </div>
          <ul class="small text-secondary ps-3 mb-3">
            ${item.points.map((pt) => `<li class="mb-1">${escapeHtml(pt)}</li>`).join('')}
          </ul>
          <div class="d-flex flex-wrap gap-1">
            ${item.stack.map((s) => `<span class="badge text-bg-light border text-secondary fw-medium">${escapeHtml(s)}</span>`).join('')}
          </div>
        </div>
      </div>`
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     6. Render Education Cards
     ------------------------------------------------------------------------ */
  const eduEl = document.getElementById('educationGrid');
  if (eduEl && education.length) {
    eduEl.innerHTML = education
      .map(
        (ed) => `
      <div class="col-12 col-md-4 d-flex">
        <div class="clean-card p-4 w-100 h-100">
          <div class="d-flex justify-content-between align-items-center mb-3 gap-2">
            <span class="badge text-bg-light border text-secondary font-mono-code">${escapeHtml(ed.period)}</span>
            <span class="badge bg-brand-soft text-brand fw-bold">${escapeHtml(ed.score)}</span>
          </div>
          <h3 class="h6 fw-bold mb-2">${escapeHtml(ed.degree)}</h3>
          <p class="small text-secondary mb-0">${escapeHtml(ed.institution)}</p>
        </div>
      </div>`
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     7. Project Detail Bootstrap Modal
     ------------------------------------------------------------------------ */
  const modalEl = document.getElementById('projectModal');
  const modalBody = document.getElementById('modalBody');
  const modalTitle = document.getElementById('modalTitle');
  const bsModal = modalEl && window.bootstrap ? new bootstrap.Modal(modalEl) : null;

  document.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-open-project]');
    if (openBtn) {
      const p = projects.find((item) => item.id === openBtn.dataset.openProject);
      if (!p || !modalBody) return;
      if (modalTitle) modalTitle.textContent = p.title;
      modalBody.innerHTML = `
        <div class="ratio ratio-16x9 mb-3 rounded-3 overflow-hidden border">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" class="w-100 h-100 object-fit-cover" />
        </div>
        <div class="d-flex flex-wrap gap-2 mb-2">
          <span class="badge bg-brand-soft text-brand">${escapeHtml(p.category)}</span>
          <span class="badge text-bg-light border text-secondary">${escapeHtml(p.year)}</span>
        </div>
        <p class="text-secondary mb-3">${escapeHtml(p.fullDesc)}</p>
        <div class="row g-2 mb-3 text-center">
          ${p.metrics
            .map(
              (m) => `
            <div class="col-4">
              <div class="p-2 rounded-3 bg-surface-alt border">
                <div class="fw-bold text-brand small">${escapeHtml(m.value)}</div>
                <div class="text-secondary" style="font-size:0.72rem;">${escapeHtml(m.label)}</div>
              </div>
            </div>`
            )
            .join('')}
        </div>
        <h4 class="h6 fw-bold mb-2">Key Highlights &amp; Responsibilities</h4>
        <ul class="small text-secondary ps-3 mb-3">
          ${p.highlights.map((h) => `<li class="mb-1">${escapeHtml(h)}</li>`).join('')}
        </ul>
        <h4 class="h6 fw-bold mb-2">Tech Stack</h4>
        <div class="d-flex flex-wrap gap-1 mb-3">
          ${p.stack.map((t) => `<span class="badge text-bg-light border text-secondary fw-medium">${escapeHtml(t)}</span>`).join('')}
        </div>
        <p class="small text-muted mb-0">${escapeHtml(p.note || '')}</p>`;
      if (bsModal) bsModal.show();
      return;
    }

    const placeholder = e.target.closest('[data-placeholder-link]');
    if (placeholder) {
      e.preventDefault();
      showToast(`Add your ${placeholder.dataset.placeholderLink} in assets/js/data.js`);
    }
  });

  /* ------------------------------------------------------------------------
     8. Copy Email Button
     ------------------------------------------------------------------------ */
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(profile.email);
      } catch {
        const tmp = document.createElement('textarea');
        tmp.value = profile.email;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
      }
      showToast(`Copied: ${profile.email}`);
    });
  }

  /* ------------------------------------------------------------------------
     9. Contact Form (Local WAMP PHP + GitHub Pages mailto / Formspree / Web3Forms)
     ------------------------------------------------------------------------ */
  const form = document.getElementById('contactForm');
  const statusEl = document.getElementById('formStatus');
  const submitBtn = document.getElementById('formSubmitBtn');

  if (form && statusEl && submitBtn) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      statusEl.className = 'mt-3 d-none';
      statusEl.textContent = '';

      const formData = new FormData(form);
      const name = (formData.get('name') || '').toString().trim();
      const email = (formData.get('email') || '').toString().trim();
      const message = (formData.get('message') || '').toString().trim();

      if (name.length < 2) {
        return setFormStatus('danger', 'Please enter your name (at least 2 characters).');
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return setFormStatus('danger', 'Please enter a valid email address.');
      }
      if (message.length < 10) {
        return setFormStatus('danger', 'Please share a brief message (at least 10 characters).');
      }

      if (window.location.protocol === 'file:') {
        return setFormStatus('warning', 'Open via WAMP (http://localhost/portfolio/) or live GitHub Pages URL.');
      }

      const isLocalPhp =
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1';

      submitBtn.disabled = true;
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending Message...';

      try {
        if (profile.formspreeEndpoint) {
          const res = await fetch(profile.formspreeEndpoint, {
            method: 'POST',
            body: formData,
            headers: { Accept: 'application/json' }
          });
          if (res.ok) {
            setFormStatus('success', `Thank you, ${name}! Your message has been sent.`);
            form.reset();
            showToast('Message sent successfully!');
          } else {
            setFormStatus('danger', 'Could not send via Formspree. Please email directly.');
          }
          return;
        }

        if (profile.web3formsKey) {
          formData.append('access_key', profile.web3formsKey);
          const res = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
          });
          const data = await res.json();
          if (res.ok && data.success) {
            setFormStatus('success', `Thank you, ${name}! Your message has been sent.`);
            form.reset();
            showToast('Message sent successfully!');
          } else {
            setFormStatus('danger', data.message || 'Could not send message. Please email directly.');
          }
          return;
        }

        if (isLocalPhp) {
          const res = await fetch(form.action, {
            method: 'POST',
            body: formData,
            headers: { Accept: 'application/json' }
          });
          const data = await res.json();
          if (res.ok && data.ok) {
            setFormStatus('success', data.message || 'Thank you! Your message has been received.');
            form.reset();
            showToast('Message sent successfully!');
          } else {
            setFormStatus('danger', data.message || 'Could not send message. Please try again.');
          }
          return;
        }

        // Static GitHub Pages fallback -> pre-filled email app
        const subjectLine = encodeURIComponent(
          (formData.get('subject') || 'Portfolio Inquiry').toString().trim()
        );
        const bodyText = encodeURIComponent(
          `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        );
        window.location.href = `mailto:${profile.email}?subject=${subjectLine}&body=${bodyText}`;
        setFormStatus(
          'success',
          `Opening your email app to send to ${profile.email}. You can also click Copy Email on the left.`
        );
        showToast('Opening email client...');
      } catch {
        setFormStatus('danger', `Could not send automatically. Please email directly at ${profile.email}.`);
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  }

  function setFormStatus(type, msg) {
    if (!statusEl) return;
    statusEl.className = `alert alert-${type} small mt-3 mb-0`;
    statusEl.textContent = msg;
  }

  /* ------------------------------------------------------------------------
     Bootstrap Toast Helper
     ------------------------------------------------------------------------ */
  function showToast(msg) {
    const toastEl = document.getElementById('appToast');
    const msgEl = document.getElementById('appToastMsg');
    if (!toastEl || !msgEl || !window.bootstrap) return;
    msgEl.textContent = msg;
    const bsToast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2800 });
    bsToast.show();
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
})();
