/* ==========================================================================
   Ajay Sharma — Portfolio Interactions & Accessibility Controller
   ========================================================================== */

(function () {
  'use strict';

  /**
   * Optional: Set your preferred email address below to enable one-click mailto launch
   * from the Direct Inquiry modal (left blank intentionally to avoid exposing unverified info).
   */
  const CONTACT_EMAIL = '';

  const CASE_STUDIES = {
    'ai-knowledge-bot': {
      number: 'CASE STUDY 01',
      title: 'AI Knowledge Bot - Delivery Assistant',
      category: 'AI / Knowledge Management / Process Improvement · Microsoft Copilot Studio · 11/2025 – 03/2026',
      sections: [
        {
          heading: 'Challenge',
          text: 'Operational teams need quick and consistent access to complex process information during requirement gathering and delivery.'
        },
        {
          heading: 'Approach',
          text: 'Created a centralized AI-powered knowledge assistant using Microsoft Copilot Studio and structured process knowledge.'
        },
        {
          heading: 'Solution',
          text: 'An intelligent assistant capable of providing process guidance and supporting delivery teams during requirement analysis.'
        }
      ],
      bulletsHeading: 'Business Value',
      bullets: [
        'Easier access to operational knowledge.',
        'Reduced dependency on manual knowledge searches.',
        'More consistent process guidance.',
        'Opportunity to reduce repetitive SME queries.',
        'Better knowledge availability for delivery teams.'
      ],
      assistantPreview: {
        title: 'Delivery Assistant · Microsoft Copilot Studio',
        badge: 'Illustrative Flow',
        userQuery: 'What inputs are required before initiating QA and UAT readiness for a new delivery request?',
        botResponse: 'Before moving into QA/UAT readiness, confirm finalized stakeholder requirements, milestone dependencies, workflow validation criteria, and tracker ownership per standard delivery guidance.'
      }
    },
    'process-excellence': {
      number: 'CASE STUDY 02',
      title: 'Operational Process Excellence',
      category: 'Operations / Governance / Continuous Improvement',
      sections: [
        {
          heading: 'Problem',
          text: 'Complex, cross-functional marketing operations require clear documentation and consistent governance so teams do not rely on ad-hoc tribal knowledge during planning, handoffs, or escalations.'
        },
        {
          heading: 'Analysis',
          text: 'Reviewed recurring operational friction across SOPs, onboarding, workflow validation, QA/UAT readiness, delivery reviews, and escalation pathways to identify where structure could improve predictability.'
        },
        {
          heading: 'Improvement',
          text: 'Created and maintained standardized SOPs, centralized process documentation, operational trackers, onboarding materials, workflow guidance, QA/UAT readiness checks, structured delivery reviews, and clear escalation handling.'
        }
      ],
      bulletsHeading: 'Operational Value',
      bullets: [
        'Greater consistency across operational execution and team handoffs.',
        'Scalable knowledge base and clearer onboarding for delivery contributors.',
        'Stronger alignment across milestones, dependencies, and status reporting.',
        'Higher delivery quality supported by repeatable QA/UAT and review governance.'
      ]
    }
  };

  /* ------------------------------------------------------------------------
     1. Header Scroll State & Progress Bar
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const progressBar = document.getElementById('scrollProgressBar');
  let scrollTicking = false;

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', scrollTop > 18);
    }
    if (progressBar) {
      progressBar.style.width = progress.toFixed(2) + '%';
    }
    scrollTicking = false;
  }

  window.addEventListener(
    'scroll',
    function () {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateScrollUI);
        scrollTicking = true;
      }
    },
    { passive: true }
  );
  updateScrollUI();

  /* ------------------------------------------------------------------------
     2. Light / Dark Theme Toggle
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById('themeToggle');
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('as-portfolio-theme', theme);
    } catch (e) {
      // Storage may be unavailable in restricted contexts
    }
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme === 'light' ? '#F8FAFC' : '#070B14');
    }
    if (themeToggle) {
      const isLight = theme === 'light';
      themeToggle.setAttribute('aria-pressed', String(isLight));
      themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
    }
  }

  applyTheme(document.documentElement.getAttribute('data-theme') || 'dark');

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  /* ------------------------------------------------------------------------
     3. Mobile Slide-Out Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function setDrawerOpen(isOpen) {
    if (!mobileDrawer || !drawerBackdrop || !mobileMenuBtn) return;

    mobileDrawer.classList.toggle('is-open', isOpen);
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    drawerBackdrop.hidden = !isOpen;
    document.body.style.overflow = isOpen ? 'hidden' : '';

    if (isOpen && drawerCloseBtn) {
      drawerCloseBtn.focus();
    } else if (!isOpen) {
      mobileMenuBtn.focus();
    }
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function () {
      const expanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!expanded);
    });
  }
  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener('click', function () {
      setDrawerOpen(false);
    });
  }
  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', function () {
      setDrawerOpen(false);
    });
  }
  mobileNavLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      setDrawerOpen(false);
    });
  });

  /* ------------------------------------------------------------------------
     4. Active Navigation Section Indicator
     ------------------------------------------------------------------------ */
  const navTargets = Array.from(document.querySelectorAll('main section[id]')).filter(function (sec) {
    return document.querySelector('.nav-link[data-section="' + sec.id + '"]');
  });
  const allNavLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

  function setActiveNav(sectionId) {
    allNavLinks.forEach(function (link) {
      link.classList.toggle('is-active', link.getAttribute('data-section') === sectionId);
    });
  }

  if ('IntersectionObserver' in window && navTargets.length > 0) {
    const navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0
      }
    );

    navTargets.forEach(function (sec) {
      navObserver.observe(sec);
    });
  }

  /* ------------------------------------------------------------------------
     5. Section Reveal Animations
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('.reveal');
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (el) {
      el.classList.add('is-visible');
    });
  } else {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealItems.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     6. Interactive Delivery Approach Workflow (Scroll + Click Activation)
     ------------------------------------------------------------------------ */
  const workflowSteps = Array.from(document.querySelectorAll('.workflow-step'));
  const workflowRailFill = document.getElementById('workflowRailFill');

  function activateWorkflowStep(stepNumber) {
    const total = workflowSteps.length || 1;
    workflowSteps.forEach(function (step) {
      const n = Number(step.getAttribute('data-workflow-step'));
      step.classList.toggle('is-active', n === stepNumber);
      step.classList.toggle('is-reached', n <= stepNumber);
    });
    if (workflowRailFill) {
      const pct = Math.max(12, Math.min(100, (stepNumber / total) * 100));
      workflowRailFill.style.height = pct + '%';
    }
  }

  workflowSteps.forEach(function (step) {
    step.addEventListener('click', function () {
      const n = Number(step.getAttribute('data-workflow-step'));
      activateWorkflowStep(n);
    });
  });

  if ('IntersectionObserver' in window && workflowSteps.length > 0 && !prefersReducedMotion) {
    const stepObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const n = Number(entry.target.getAttribute('data-workflow-step'));
            activateWorkflowStep(n);
          }
        });
      },
      { rootMargin: '-38% 0px -42% 0px', threshold: 0.1 }
    );

    workflowSteps.forEach(function (step) {
      stepObserver.observe(step);
    });
  }

  /* ------------------------------------------------------------------------
     7. Case Studies: Inline Expand & Full Dialog Modal
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-toggle-expand]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const targetId = btn.getAttribute('data-toggle-expand');
      const panel = document.getElementById(targetId);
      if (!panel) return;

      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isExpanded));
      panel.hidden = isExpanded;
      btn.textContent = isExpanded ? 'Quick Expand' : 'Collapse Details';
    });
  });

  const caseModalOverlay = document.getElementById('caseModalOverlay');
  const caseModalClose = document.getElementById('caseModalClose');
  const caseModalNumber = document.getElementById('caseModalNumber');
  const caseModalTitle = document.getElementById('caseModalTitle');
  const caseModalCategory = document.getElementById('caseModalCategory');
  const caseModalBody = document.getElementById('caseModalBody');
  let lastTriggerElement = null;

  function renderCaseStudyModal(caseId) {
    const data = CASE_STUDIES[caseId];
    if (!data || !caseModalOverlay) return;

    caseModalNumber.textContent = data.number;
    caseModalTitle.textContent = data.title;
    caseModalCategory.textContent = data.category;

    caseModalBody.innerHTML = '';

    data.sections.forEach(function (sec) {
      const block = document.createElement('div');
      block.className = 'modal-section-block';
      const h4 = document.createElement('h4');
      h4.textContent = sec.heading;
      const p = document.createElement('p');
      p.textContent = sec.text;
      block.appendChild(h4);
      block.appendChild(p);
      caseModalBody.appendChild(block);
    });

    const bulletsBlock = document.createElement('div');
    bulletsBlock.className = 'modal-section-block';
    const bulletsTitle = document.createElement('h4');
    bulletsTitle.textContent = data.bulletsHeading;
    const ul = document.createElement('ul');
    ul.className = 'clean-list';
    data.bullets.forEach(function (item) {
      const li = document.createElement('li');
      li.textContent = item;
      ul.appendChild(li);
    });
    bulletsBlock.appendChild(bulletsTitle);
    bulletsBlock.appendChild(ul);
    caseModalBody.appendChild(bulletsBlock);

    if (data.assistantPreview) {
      const preview = document.createElement('div');
      preview.className = 'bot-preview';

      const bar = document.createElement('div');
      bar.className = 'bot-preview__bar';
      const titleSpan = document.createElement('span');
      titleSpan.className = 'bot-preview__title';
      const dot = document.createElement('span');
      dot.className = 'bot-preview__dot';
      titleSpan.appendChild(dot);
      titleSpan.appendChild(document.createTextNode(data.assistantPreview.title));

      const badgeSpan = document.createElement('span');
      badgeSpan.textContent = data.assistantPreview.badge;
      bar.appendChild(titleSpan);
      bar.appendChild(badgeSpan);

      const msgs = document.createElement('div');
      msgs.className = 'bot-preview__messages';
      const userMsg = document.createElement('div');
      userMsg.className = 'bot-msg bot-msg--user';
      userMsg.textContent = data.assistantPreview.userQuery;
      const botMsg = document.createElement('div');
      botMsg.className = 'bot-msg bot-msg--assistant';
      botMsg.textContent = data.assistantPreview.botResponse;

      msgs.appendChild(userMsg);
      msgs.appendChild(botMsg);
      preview.appendChild(bar);
      preview.appendChild(msgs);
      caseModalBody.appendChild(preview);
    }

    caseModalOverlay.hidden = false;
    document.body.style.overflow = 'hidden';
    if (caseModalClose) caseModalClose.focus();
  }

  function closeAllModals() {
    if (caseModalOverlay && !caseModalOverlay.hidden) {
      caseModalOverlay.hidden = true;
    }
    if (emailModalOverlay && !emailModalOverlay.hidden) {
      emailModalOverlay.hidden = true;
    }
    document.body.style.overflow = '';
    if (lastTriggerElement && typeof lastTriggerElement.focus === 'function') {
      lastTriggerElement.focus();
      lastTriggerElement = null;
    }
  }

  document.querySelectorAll('[data-open-case]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      lastTriggerElement = btn;
      renderCaseStudyModal(btn.getAttribute('data-open-case'));
    });
  });

  if (caseModalClose) {
    caseModalClose.addEventListener('click', closeAllModals);
  }
  if (caseModalOverlay) {
    caseModalOverlay.addEventListener('click', function (e) {
      if (e.target === caseModalOverlay) closeAllModals();
    });
  }

  /* ------------------------------------------------------------------------
     8. Direct Email / Contact Modal
     ------------------------------------------------------------------------ */
  const emailModalOverlay = document.getElementById('emailModalOverlay');
  const emailModalClose = document.getElementById('emailModalClose');
  const contactDraftForm = document.getElementById('contactDraftForm');
  const copyMessageBtn = document.getElementById('copyMessageBtn');
  const sendEmailBtnText = document.getElementById('sendEmailBtnText');
  const contactFormStatus = document.getElementById('contactFormStatus');

  if (sendEmailBtnText && !CONTACT_EMAIL) {
    sendEmailBtnText.textContent = 'Prepare & Copy Message';
  }

  document.querySelectorAll('[data-open-email-modal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!emailModalOverlay) return;
      lastTriggerElement = btn;
      emailModalOverlay.hidden = false;
      document.body.style.overflow = 'hidden';
      if (contactFormStatus) contactFormStatus.textContent = '';
      if (emailModalClose) emailModalClose.focus();
    });
  });

  if (emailModalClose) {
    emailModalClose.addEventListener('click', closeAllModals);
  }
  if (emailModalOverlay) {
    emailModalOverlay.addEventListener('click', function (e) {
      if (e.target === emailModalOverlay) closeAllModals();
    });
  }

  function buildInquiryPayload() {
    const name = (document.getElementById('senderName')?.value || '').trim();
    const topic = (document.getElementById('inquiryTopic')?.value || '').trim();
    const message = (document.getElementById('inquiryMessage')?.value || '').trim();
    const subject = topic + (name ? ' — from ' + name : '');
    const body = (name ? 'From: ' + name + '\n' : '') + 'Topic: ' + topic + '\n\n' + message;
    return { subject, body };
  }

  function copyToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () {
          if (contactFormStatus) contactFormStatus.textContent = successMsg;
        },
        function () {
          if (contactFormStatus) contactFormStatus.textContent = 'Unable to copy automatically — please copy your message manually.';
        }
      );
    } else if (contactFormStatus) {
      contactFormStatus.textContent = 'Clipboard unavailable here — please copy your message or reach out via LinkedIn.';
    }
  }

  if (copyMessageBtn) {
    copyMessageBtn.addEventListener('click', function () {
      const payload = buildInquiryPayload();
      copyToClipboard(payload.subject + '\n\n' + payload.body, 'Message copied to clipboard. You can paste it directly on LinkedIn or email.');
    });
  }

  if (contactDraftForm) {
    contactDraftForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const payload = buildInquiryPayload();
      if (CONTACT_EMAIL) {
        const mailto =
          'mailto:' +
          encodeURIComponent(CONTACT_EMAIL) +
          '?subject=' +
          encodeURIComponent(payload.subject) +
          '&body=' +
          encodeURIComponent(payload.body);
        window.location.href = mailto;
        if (contactFormStatus) contactFormStatus.textContent = 'Opening your default email application...';
      } else {
        copyToClipboard(
          payload.subject + '\n\n' + payload.body,
          'Draft copied to clipboard — connect via LinkedIn to send immediately, or add CONTACT_EMAIL in js/main.js for mailto.'
        );
      }
    });
  }

  /* Global Escape key handler */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (mobileDrawer && mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
      }
      if ((caseModalOverlay && !caseModalOverlay.hidden) || (emailModalOverlay && !emailModalOverlay.hidden)) {
        closeAllModals();
      }
    }
  });

  /* Current Year */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
