/* ==========================================================================
   2PM Suite™ — Leadership & Organizational Performance
   Navigation, Lightbox, Pre-fill & Inquiry Delivery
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
     Platform Screenshot Lightbox
     ------------------------------------------------------------------------ */
  const lightboxTrigger = document.getElementById('platformLightboxTrigger');
  const lightbox = document.getElementById('platformLightbox');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');

  function openLightbox() {
    if (!lightbox) return;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lightboxCloseBtn) lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (lightboxTrigger) {
    lightboxTrigger.addEventListener('click', openLightbox);
    lightboxTrigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox();
      }
    });
  }

  if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && lightbox.classList.contains('open')) {
      closeLightbox();
    }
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
        feedback.textContent = `Thank you, ${name}. Your inquiry has been received—we will follow up directly.`;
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
