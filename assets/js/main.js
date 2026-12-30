/* ==========================================================================
   Manish Kumar Aada — Interactive Portfolio Logic
   ========================================================================== */

(function () {
  'use strict';

  const cfg = window.PORTFOLIO_CONFIG || {};
  const profile = cfg.profile || {};
  const projects = cfg.projects || [];
  const experience = cfg.experience || [];
  const education = cfg.education || [];

  /* ------------------------------------------------------------------------
     1. Theme Toggle (Dark Default + Persistent Preference)
     ------------------------------------------------------------------------ */
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('mka-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  } else {
    root.setAttribute('data-theme', 'dark');
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      localStorage.setItem('mka-theme', next);
      showToast(`Switched to ${next} theme`);
    });
  }

  /* ------------------------------------------------------------------------
     2. Sticky Header, Scroll Spy & Back To Top
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const backToTop = document.getElementById('backToTop');
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav a[href^="#"]');
  const sections = document.querySelectorAll('main section[id]');

  function handleScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 24);
    if (backToTop) backToTop.classList.toggle('show', y > 480);

    let current = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (y >= top) current = sec.getAttribute('id');
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${current}`);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileNav = document.getElementById('mobileNav');

  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (!mobileNav.contains(e.target) && !mobileToggle.contains(e.target)) {
        mobileNav.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Hydrate Profile Links & Optional Avatar Image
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

  /* Live IST Clock in Hero Card */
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
     5. Subtle Role Typing Animation
     ------------------------------------------------------------------------ */
  const typingEl = document.getElementById('typingRole');
  const roles = cfg.typingRoles || ['PHP / Laravel Full-Stack Developer'];
  let roleIdx = 0;
  let charIdx = roles[0].length;
  let deleting = false;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (typingEl && !prefersReduced) {
    typingEl.textContent = roles[0];
    setTimeout(tickTyping, 2200);
  } else if (typingEl) {
    typingEl.textContent = roles[0];
  }

  function tickTyping() {
    const word = roles[roleIdx];
    if (!deleting) {
      charIdx++;
      typingEl.textContent = word.slice(0, charIdx);
      if (charIdx === word.length) {
        deleting = true;
        setTimeout(tickTyping, 2400);
        return;
      }
      setTimeout(tickTyping, 48);
    } else {
      charIdx--;
      typingEl.textContent = word.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tickTyping, 320);
        return;
      }
      setTimeout(tickTyping, 28);
    }
  }

  /* ------------------------------------------------------------------------
     6. Render Projects + Category Filtering
     ------------------------------------------------------------------------ */
  const projectsGrid = document.getElementById('projectsGrid');
  const filterButtons = document.querySelectorAll('.filter-btn');

  function renderProjects(filter = 'all') {
    if (!projectsGrid) return;
    const filtered =
      filter === 'all'
        ? projects
        : projects.filter((p) => (p.categories || []).includes(filter));

    projectsGrid.innerHTML = filtered
      .map(
        (p, idx) => `
      <article class="project-card reveal visible" style="transition-delay:${Math.min(idx * 50, 200)}ms">
        <div class="project-thumb">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)} dashboard preview" loading="lazy" />
          <span class="project-cat-badge">${escapeHtml(p.category)}</span>
        </div>
        <div class="project-body">
          <div class="project-meta-row">
            <span>PROJECT 0${projects.indexOf(p) + 1}</span>
            <span>${escapeHtml(p.year)}</span>
          </div>
          <h3 class="project-title">${escapeHtml(p.title)}</h3>
          <p class="project-desc">${escapeHtml(p.shortDesc)}</p>
          <div class="project-tags">
            ${p.stack.slice(0, 4).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
          </div>
          <div class="project-actions">
            <button type="button" class="project-link" data-open-project="${escapeHtml(p.id)}">
              View Case Study
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </button>
            <div class="project-icon-links">
              <a href="${escapeHtml(p.repoUrl)}" ${p.repoUrl !== '#' ? 'target="_blank" rel="noopener"' : 'data-placeholder-link="GitHub repository URL"'} aria-label="${escapeHtml(p.title)} source code" title="Source Code">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </a>
              <a href="${escapeHtml(p.liveUrl)}" ${p.liveUrl !== '#' ? 'target="_blank" rel="noopener"' : 'data-placeholder-link="Live demo URL"'} aria-label="${escapeHtml(p.title)} live demo" title="Live Preview">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
              </a>
            </div>
          </div>
        </div>
      </article>`
      )
      .join('');
  }

  renderProjects('all');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      renderProjects(btn.dataset.filter || 'all');
    });
  });

  /* Delegate clicks for project case-study modal & placeholder links */
  document.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-open-project]');
    if (openBtn) {
      openProjectModal(openBtn.dataset.openProject);
      return;
    }

    const placeholder = e.target.closest('[data-placeholder-link]');
    if (placeholder) {
      e.preventDefault();
      showToast(`Add your ${placeholder.dataset.placeholderLink} in assets/js/data.js before going live.`);
    }
  });

  /* ------------------------------------------------------------------------
     7. Render Experience Timeline
     ------------------------------------------------------------------------ */
  const timelineEl = document.getElementById('experienceTimeline');
  if (timelineEl) {
    timelineEl.innerHTML = experience
      .map(
        (item) => `
      <article class="timeline-item reveal">
        <span class="timeline-dot" aria-hidden="true"></span>
        <div class="timeline-card">
          <div class="timeline-head">
            <div>
              <h3 class="timeline-role">${escapeHtml(item.role)}</h3>
              <p class="timeline-org">${escapeHtml(item.company)}</p>
            </div>
            <span class="timeline-period">${escapeHtml(item.period)}</span>
          </div>
          <ul class="timeline-points">
            ${item.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
          </ul>
          <div class="timeline-stack">
            ${item.stack.map((s) => `<span class="tag">${escapeHtml(s)}</span>`).join('')}
          </div>
        </div>
      </article>`
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     7b. Render Education Cards
     ------------------------------------------------------------------------ */
  const eduEl = document.getElementById('educationGrid');
  if (eduEl && education.length) {
    eduEl.innerHTML = education
      .map(
        (ed) => `
      <article class="edu-card reveal">
        <div class="edu-top">
          <span class="timeline-period">${escapeHtml(ed.period)}</span>
          <span class="edu-score">${escapeHtml(ed.score)}</span>
        </div>
        <h3 class="edu-degree">${escapeHtml(ed.degree)}</h3>
        <p class="edu-inst">${escapeHtml(ed.institution)}</p>
      </article>`
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     8. Case Study Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('projectModal');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  let lastFocusedEl = null;

  function openProjectModal(projectId) {
    const p = projects.find((item) => item.id === projectId);
    if (!p || !modal || !modalBody) return;

    lastFocusedEl = document.activeElement;
    modalBody.innerHTML = `
      <div class="modal-cover">
        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)} full preview" />
      </div>
      <div class="modal-content">
        <div class="modal-eyebrow">${escapeHtml(p.category)} · ${escapeHtml(p.year)}</div>
        <h2 class="modal-title" id="modalTitle">${escapeHtml(p.title)}</h2>
        <p class="modal-summary">${escapeHtml(p.fullDesc)}</p>

        <div class="modal-metrics">
          ${p.metrics
            .map(
              (m) => `
            <div class="modal-metric-box">
              <strong>${escapeHtml(m.value)}</strong>
              <span>${escapeHtml(m.label)}</span>
            </div>`
            )
            .join('')}
        </div>

        <h3 class="modal-section-title">Key Engineering Highlights</h3>
        <ul class="modal-list">
          ${p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
        </ul>

        <h3 class="modal-section-title">Technology Stack</h3>
        <div class="project-tags" style="margin-bottom:14px;">
          ${p.stack.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
        </div>

        <p style="font-size:0.78rem; color:var(--text-muted); margin-bottom:18px;">${escapeHtml(p.note || '')}</p>

        <div class="modal-actions">
          <a href="${escapeHtml(p.liveUrl)}" class="btn btn-primary btn-sm" ${p.liveUrl !== '#' ? 'target="_blank" rel="noopener"' : 'data-placeholder-link="Live demo URL"'}>
            Live Demo
          </a>
          <a href="${escapeHtml(p.repoUrl)}" class="btn btn-secondary btn-sm" ${p.repoUrl !== '#' ? 'target="_blank" rel="noopener"' : 'data-placeholder-link="GitHub repository URL"'}>
            Source Code
          </a>
          <a href="#contact" class="btn btn-ghost btn-sm" id="modalDiscussBtn">
            Discuss a Similar Project
          </a>
        </div>
      </div>`;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();

    const discussBtn = document.getElementById('modalDiscussBtn');
    if (discussBtn) {
      discussBtn.addEventListener('click', () => closeProjectModal());
    }
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
      closeProjectModal();
    }
  });

  /* ------------------------------------------------------------------------
     9. Copy Email Button
     ------------------------------------------------------------------------ */
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(profile.email);
        showToast(`Copied: ${profile.email}`);
      } catch {
        const tmp = document.createElement('textarea');
        tmp.value = profile.email;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
        showToast(`Copied: ${profile.email}`);
      }
    });
  }

  /* ------------------------------------------------------------------------
     10. Contact Form AJAX (connects to contact.php on WAMP / PHP hosting)
     ------------------------------------------------------------------------ */
  const form = document.getElementById('contactForm');
  const statusEl = document.getElementById('formStatus');
  const submitBtn = document.getElementById('formSubmitBtn');

  if (form && statusEl && submitBtn) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      statusEl.className = 'form-status';
      statusEl.textContent = '';

      const formData = new FormData(form);
      const name = (formData.get('name') || '').toString().trim();
      const email = (formData.get('email') || '').toString().trim();
      const message = (formData.get('message') || '').toString().trim();

      if (name.length < 2) {
        return setFormStatus('error', 'Please enter your name (at least 2 characters).');
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return setFormStatus('error', 'Please enter a valid email address.');
      }
      if (message.length < 10) {
        return setFormStatus('error', 'Please share a brief message (at least 10 characters).');
      }

      if (window.location.protocol === 'file:') {
        return setFormStatus(
          'error',
          'Open this portfolio via WAMP (http://localhost/portfolio/) so contact.php can process submissions.'
        );
      }

      const isLocalPhp =
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1';

      submitBtn.disabled = true;
      const originalText = submitBtn.innerHTML;
      submitBtn.textContent = 'Sending Message...';

      try {
        // Option 1: Formspree (recommended for GitHub Pages)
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
            setFormStatus('error', 'Could not send via Formspree. Please email directly.');
          }
          return;
        }

        // Option 2: Web3Forms (free API key for GitHub Pages)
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
            setFormStatus('error', data.message || 'Could not send message. Please email directly.');
          }
          return;
        }

        // Option 3: Local WAMP PHP handler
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
            setFormStatus('error', data.message || 'Could not send message. Please try again.');
          }
          return;
        }

        // Option 4: Static live fallback (GitHub Pages without API key) -> mailto
        const subjectLine = encodeURIComponent(
          (formData.get('subject') || 'Portfolio Inquiry').toString().trim()
        );
        const bodyText = encodeURIComponent(
          `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        );
        window.location.href = `mailto:${profile.email}?subject=${subjectLine}&body=${bodyText}`;
        setFormStatus(
          'success',
          `Opening your email app to send to ${profile.email}. (You can also click Copy Email on the left.)`
        );
        showToast('Opening email client...');
      } catch {
        setFormStatus(
          'error',
          `Could not send automatically. Please email directly at ${profile.email}.`
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      }
    });
  }

  function setFormStatus(type, msg) {
    if (!statusEl) return;
    statusEl.className = `form-status ${type}`;
    statusEl.textContent = msg;
  }

  /* ------------------------------------------------------------------------
     11. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReduced) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('visible'));
  }

  /* ------------------------------------------------------------------------
     Utilities
     ------------------------------------------------------------------------ */
  let toastTimer;
  function showToast(msg) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMsg');
    if (!toast || !toastMsg) return;
    toastMsg.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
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
