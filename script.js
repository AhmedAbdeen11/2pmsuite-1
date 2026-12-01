/* ==========================================================================
   2PM Suite™ — Leadership & Organizational Performance
   Navigation, Program Pillar Tabs, Pre-fill & Inquiry Delivery
   ========================================================================== */

(function () {
  'use strict';

  const footerYear = document.getElementById('footerYear');
  if (footerYear) {
    footerYear.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const siteNav = document.getElementById('siteNav');

  if (mobileMenuBtn && siteNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('is-open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('is-open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------------
     Core Programs Pillar Tab Bar (Overview | Align Leaders | Empower Teams | Drive Results)
     ------------------------------------------------------------------------ */
  const pillarTabs = document.querySelectorAll('[data-pillar-tab]');
  const pillarCards = document.querySelectorAll('[data-pillar]');

  function activatePillarTab(target) {
    pillarTabs.forEach((btn) => {
      const isActive = btn.getAttribute('data-pillar-tab') === target;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    pillarCards.forEach((card) => {
      const pillar = card.getAttribute('data-pillar');
      if (target === 'all') {
        card.classList.remove('is-hidden', 'is-spotlight');
      } else if (pillar === target) {
        card.classList.remove('is-hidden');
        card.classList.add('is-spotlight');
      } else {
        card.classList.add('is-hidden');
        card.classList.remove('is-spotlight');
      }
    });
  }

  pillarTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      activatePillarTab(btn.getAttribute('data-pillar-tab'));
    });
  });

  // Hero pillar links jump to #programs and focus that pillar
  document.querySelectorAll('[data-pillar-jump]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = link.getAttribute('data-pillar-jump');
      activatePillarTab(target);
      const programsEl = document.getElementById('programs');
      if (programsEl) {
        e.preventDefault();
        programsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ------------------------------------------------------------------------
     Inquiry Topic Pre-fill from Facilitation & Offering Links
     ------------------------------------------------------------------------ */
  const topicSelect = document.getElementById('contactTopic');

  document.querySelectorAll('[data-prefill]').forEach((el) => {
    el.addEventListener('click', (e) => {
      const value = el.getAttribute('data-prefill');
      if (topicSelect && value) {
        const exists = Array.from(topicSelect.options).some((opt) => opt.value === value);
        if (exists) {
          topicSelect.value = value;
        }
      }
      const target = document.getElementById('inquire');
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ------------------------------------------------------------------------
     Inquiry Form Submission (FormSubmit delivery to angie@2pmsuite.com)
     ------------------------------------------------------------------------ */
  const inquiryForm = document.getElementById('inquiryForm');
  const feedback = document.getElementById('inquiryFeedback');

  if (inquiryForm && feedback) {
    inquiryForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = (document.getElementById('contactName').value || '').trim();
      const email = (document.getElementById('contactEmail').value || '').trim();
      const org = (document.getElementById('contactOrg').value || '').trim();
      const topic = (document.getElementById('contactTopic').value || '').trim();
      const message = (document.getElementById('contactMessage').value || '').trim();
      const submitBtn = inquiryForm.querySelector('button[type="submit"]');

      if (!name || !email || !email.includes('@') || !message) {
        feedback.style.color = '#a33b4a';
        feedback.textContent = 'Please provide your name, a valid email address, and a brief message.';
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }
      feedback.style.color = 'var(--ink-muted)';
      feedback.textContent = 'Sending your inquiry...';

      try {
        const response = await fetch('https://formsubmit.co/ajax/angie@2pmsuite.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            name,
            email,
            organization: org || 'Not specified',
            topic,
            message,
            _subject: `2PM Suite Inquiry: ${topic}`,
            _replyto: email,
            _template: 'table'
          })
        });

        const result = await response.json().catch(() => null);
        const delivered = result && (result.success === true || result.success === 'true');

        if (!response.ok || !delivered) {
          throw new Error((result && result.message) || 'Delivery failed');
        }

        feedback.style.color = 'var(--teal-700)';
        feedback.textContent = `Thank you, ${name}. Your inquiry has been received—Angie will follow up directly.`;
        inquiryForm.reset();
      } catch (err) {
        console.error('Inquiry submission error:', err);
        feedback.style.color = '#a33b4a';
        feedback.textContent = 'Something went wrong sending your inquiry. Please try again in a moment.';
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send inquiry';
        }
      }
    });
  }
})();
