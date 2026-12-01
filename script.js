/* ==========================================================================
   2PM — Leadership & Organizational Performance
   Interactive Behavior & Practice Excellence Sandbox
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Areas of Expertise Program Data (Modal Content)
     ------------------------------------------------------------------------ */
  const PROGRAMS = {
    'leadership-development': {
      eyebrow: 'Area 01 · Leadership Development',
      title: 'Leadership Development',
      tagline: 'Developing leaders to inspire, align, and execute.',
      summary:
        'Develop leaders at every level by strengthening the mindset, skills, and confidence needed to lead effectively—from emerging managers to seasoned C-suite executives.',
      focus: [
        'Executive presence, emotional intelligence, and adaptive leadership mindset',
        'Delegation, coaching conversations, and high-accountability management',
        'Leading through change, ambiguity, and rapid organizational growth',
        'Building a sustainable leadership pipeline and succession readiness'
      ],
      formats: ['1:1 Executive Coaching', 'Leadership Cohorts', '360° Diagnostics', 'Custom Workshops'],
      selectValue: 'Leadership Development'
    },
    'team-performance': {
      eyebrow: 'Area 02 · Team Performance',
      title: 'Team Performance & Organizational Effectiveness',
      tagline: 'Building high-performing teams with clear roles, accountability, and collaboration.',
      summary:
        'Help teams build the trust, structure, and alignment needed to maximize performance—eliminating role ambiguity, siloed decision-making, and execution friction.',
      focus: [
        'Role clarity, decision rights, and future-state organizational design',
        'Psychological safety, healthy debate, and cross-functional trust',
        'Operating rhythms, meeting architecture, and accountability systems',
        'Capacity planning and workload balancing using Practice Excellence tools'
      ],
      formats: ['Team Diagnostics', 'Role Clarity Labs', 'Org Structure Modeling', 'Facilitated Offsites'],
      selectValue: 'Team Performance & Organizational Effectiveness'
    },
    'strategy-growth': {
      eyebrow: 'Area 03 · Strategy & Growth',
      title: 'Strategy, Growth & Business Performance',
      tagline: 'Aligning strategy with execution to drive sustainable growth and business performance.',
      summary:
        'Partner with leaders to define organizational vision, establish strategic priorities, and create practical plans that drive measurable results.',
      focus: [
        'Multi-year visioning, market positioning, and strategic focus',
        'Translating annual objectives into quarterly priorities and KPIs',
        'Practice and business model optimization for scalable growth',
        'Quarterly business reviews and execution governance'
      ],
      formats: ['Strategic Advisory', 'Annual Business Planning', '5-Year Visioning', 'Quarterly Reviews'],
      selectValue: 'Strategy, Growth & Business Performance'
    },
    'professional-development': {
      eyebrow: 'Area 04 · Professional Development',
      title: 'Professional Development',
      tagline: 'Empowering professionals to grow, lead, and succeed throughout their careers.',
      summary:
        'Equip professionals with the skills, confidence, and strategies needed to grow throughout their careers and create meaningful career success.',
      focus: [
        'Career architecture, personal brand, and upward mobility strategies',
        'High-impact communication, stakeholder influence, and negotiation',
        'Strategic time, energy, and priority mastery for busy professionals',
        'Transitioning from individual contributor to respected team leader'
      ],
      formats: ['Career Coaching', 'High-Potential Programs', 'Skill Intensives', 'Group Masterminds'],
      selectValue: 'Professional Development'
    },
    'executive-advisory': {
      eyebrow: 'Area 05 · Executive Advisory',
      title: 'Executive Advisory & Consulting',
      tagline: 'Partnering with executives and leadership teams to drive organizational performance.',
      summary:
        'Solve complex organizational challenges, strengthen leadership effectiveness, and drive organizational performance through strategic consulting, coaching, and organizational development.',
      focus: [
        'Confidential thought partnership for CEOs, founders, and practice owners',
        'Navigating inflection points, restructures, M&A, and leadership transitions',
        'Designing bespoke organizational development and culture initiatives',
        'Ongoing retainer advisory paired with the 2PM Practice Excellence platform'
      ],
      formats: ['Retained Advisory', 'Executive Sounding Board', 'Org Transformation', 'Board Readiness'],
      selectValue: 'Executive Advisory & Consulting'
    },
    'executive-communications': {
      eyebrow: 'Area 06 · Executive Communications',
      title: 'Executive Communications & Thought Leadership',
      tagline: 'Develop impactful executive communications that inform, influence, and engage audiences.',
      summary:
        'Develop communications that inform, influence, and engage audiences—from speeches and presentations to thought leadership and strategic messaging.',
      focus: [
        'Keynote speeches, town halls, and high-stakes board presentations',
        'Executive narrative development and change-management messaging',
        'Thought leadership positioning, articles, and industry visibility',
        'Coaching leaders on clarity, gravitas, and persuasive storytelling'
      ],
      formats: ['Speech & Keynote Prep', 'Strategic Messaging', 'Thought Leadership', 'Presentation Coaching'],
      selectValue: 'Executive Communications & Thought Leadership'
    }
  };

  /* ------------------------------------------------------------------------
     2. Sticky Header & Mobile Navigation
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 24);
  }

  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    });

    mobileDrawer.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileDrawer.setAttribute('aria-hidden', 'true');
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Program Detail Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('programModal');
  const modalEyebrow = document.getElementById('modalEyebrow');
  const modalTitle = document.getElementById('modalTitle');
  const modalTagline = document.getElementById('modalTagline');
  const modalSummary = document.getElementById('modalSummary');
  const modalFocusList = document.getElementById('modalFocusList');
  const modalFormats = document.getElementById('modalFormats');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalInquireBtn = document.getElementById('modalInquireBtn');
  const interestSelect = document.getElementById('interestArea');

  let activeProgramValue = '';

  function openProgramModal(key) {
    const data = PROGRAMS[key];
    if (!data || !modal) return;

    activeProgramValue = data.selectValue;
    modalEyebrow.textContent = data.eyebrow;
    modalTitle.textContent = data.title;
    modalTagline.textContent = data.tagline;
    modalSummary.textContent = data.summary;

    modalFocusList.innerHTML = '';
    data.focus.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalFocusList.appendChild(li);
    });

    modalFormats.innerHTML = '';
    data.formats.forEach((fmt) => {
      const span = document.createElement('span');
      span.className = 'tag';
      span.textContent = fmt;
      modalFormats.appendChild(span);
    });

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    modalCloseBtn.focus();
  }

  function closeProgramModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  document.querySelectorAll('[data-program]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProgramModal(btn.getAttribute('data-program'));
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProgramModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProgramModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
      closeProgramModal();
    }
  });

  if (modalInquireBtn) {
    modalInquireBtn.addEventListener('click', () => {
      closeProgramModal();
      prefillAndScrollToContact(activeProgramValue);
    });
  }

  /* ------------------------------------------------------------------------
     4. Executive Facilitation Accordion & Pre-fill Buttons
     ------------------------------------------------------------------------ */
  const accordion = document.getElementById('facilitationAccordion');
  if (accordion) {
    const items = accordion.querySelectorAll('.facilitation-item');
    items.forEach((item) => {
      const trigger = item.querySelector('.facilitation-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', () => {
        const isCurrentlyOpen = item.classList.contains('open');
        items.forEach((other) => {
          other.classList.remove('open');
          const otherBtn = other.querySelector('.facilitation-trigger');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        });
        if (!isCurrentlyOpen) {
          item.classList.add('open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  function prefillAndScrollToContact(value) {
    if (interestSelect && value) {
      const optionExists = Array.from(interestSelect.options).some((opt) => opt.value === value);
      if (optionExists) {
        interestSelect.value = value;
      }
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  document.querySelectorAll('[data-prefill]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      prefillAndScrollToContact(el.getAttribute('data-prefill'));
    });
  });

  /* ------------------------------------------------------------------------
     5. Interactive 2PM Practice Excellence Platform Sandbox
     ------------------------------------------------------------------------ */
  const appNavBtns = document.querySelectorAll('[data-app-tab]');
  const appViews = document.querySelectorAll('.app-view');

  appNavBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-app-tab');
      appNavBtns.forEach((b) => b.classList.toggle('active', b === btn));
      appViews.forEach((view) => {
        view.classList.toggle('active', view.id === `appView-${target}`);
      });
    });
  });

  // Live Team Scenario Reactivity
  const demoRoleTitle = document.getElementById('demoRoleTitle');
  const demoReportsTo = document.getElementById('demoReportsTo');
  const demoRoleStatus = document.getElementById('demoRoleStatus');
  const demoReportCbs = document.querySelectorAll('.demo-report-cb');
  const demoImpactSummary = document.getElementById('demoImpactSummary');
  const demoCapacityNote = document.getElementById('demoCapacityNote');
  const demoAlternativeNote = document.getElementById('demoAlternativeNote');

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function updateTeamScenario() {
    if (!demoRoleTitle || !demoImpactSummary) return;

    const title = demoRoleTitle.value.trim() || 'Untitled Role';
    const reportsTo = demoReportsTo ? demoReportsTo.value : 'Practice Owner';
    const status = demoRoleStatus ? demoRoleStatus.value : 'Proposed / unfilled';
    const selectedReports = Array.from(demoReportCbs)
      .filter((cb) => cb.checked)
      .map((cb) => cb.value);

    const count = selectedReports.length;
    const relLabel = count === 1 ? '1 reporting relationship' : `${count} reporting relationships`;

    demoImpactSummary.innerHTML = `Adds one <strong>${escapeHtml(status)}</strong> role (<strong>${escapeHtml(title)}</strong>) reporting to <strong>${escapeHtml(reportsTo)}</strong> with <strong>${relLabel}</strong>.`;

    if (status === 'Internal promotion') {
      demoCapacityNote.textContent =
        'Backfill impact detected: elevating an existing team member frees executive span of control, but check Role Gaps for operational coverage.';
    } else if (status === 'Active search') {
      demoCapacityNote.textContent =
        'Active recruitment mode: ensure role profile, onboarding milestones, and 90-day accountability metrics are finalized before interviews.';
    } else {
      demoCapacityNote.textContent =
        'This role is an option, not a confirmed hiring recommendation. Review current workload in Role Gaps before deciding.';
    }

    if (selectedReports.length > 0) {
      demoAlternativeNote.textContent = `Explore ${selectedReports[0]} coordinating operations without adding headcount, if their capacity and experience support it.`;
    } else {
      demoAlternativeNote.textContent =
        'With zero direct reports assigned, consider whether this scope can be structured as an individual contributor or fractional advisory role.';
    }
  }

  if (demoRoleTitle) demoRoleTitle.addEventListener('input', updateTeamScenario);
  if (demoReportsTo) demoReportsTo.addEventListener('change', updateTeamScenario);
  if (demoRoleStatus) demoRoleStatus.addEventListener('change', updateTeamScenario);
  demoReportCbs.forEach((cb) => cb.addEventListener('change', updateTeamScenario));
  updateTeamScenario();

  /* ------------------------------------------------------------------------
     6. Consultation Form Validation & Confirmation
     ------------------------------------------------------------------------ */
  const form = document.getElementById('consultationForm');
  const formSuccess = document.getElementById('formSuccess');
  const formSuccessMessage = document.getElementById('formSuccessMessage');
  const resetFormBtn = document.getElementById('resetFormBtn');

  if (form && formSuccess) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const name = document.getElementById('fullName').value.trim();
      const area = interestSelect ? interestSelect.value : '2PM programs';

      formSuccessMessage.textContent = `Thank you, ${name}. We have received your inquiry regarding ${area} and will follow up promptly to schedule your discovery consultation.`;
      form.style.display = 'none';
      formSuccess.classList.add('visible');
    });

    if (resetFormBtn) {
      resetFormBtn.addEventListener('click', () => {
        form.reset();
        form.style.display = 'block';
        formSuccess.classList.remove('visible');
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. Scroll Reveal Animations & Current Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }
})();
