(() => {
  const CONTACT_EMAIL = 'jamiatmaljagatram@gmail.com';
  const toastEl = document.getElementById('toast');
  const toastMessageEl = document.getElementById('toast-message');
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const formMailtoLink = document.getElementById('form-mailto-link');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl || !toastMessageEl) return;
    toastMessageEl.textContent = msg;
    toastEl.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 3800);
  }

  document.querySelectorAll('.inquire-cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-inquire-category');
      const msgInput = document.getElementById('c-message');
      const contactSection = document.getElementById('contact');
      if (msgInput) {
        msgInput.value = `Hi JJ Fruits team, I would like to check current seasonal availability and wholesale rates for ${category}.`;
      }
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
      if (msgInput) msgInput.focus();
    });
  });

  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('c-name').value.trim();
      const biz = document.getElementById('c-biz').value.trim();
      const email = document.getElementById('c-email').value.trim();
      const phone = document.getElementById('c-phone').value.trim();
      const message = document.getElementById('c-message').value.trim();

      const subject = biz
        ? `Wholesale Inquiry from ${name} (${biz})`
        : `Wholesale Inquiry from ${name}`;

      const bodyLines = [
        `Name: ${name}`,
        biz ? `Business / Hotel: ${biz}` : null,
        `Email: ${email}`,
        `Phone: ${phone}`,
        '',
        'Message:',
        message,
      ].filter(line => line !== null);

      const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

      if (formMailtoLink) {
        formMailtoLink.href = mailtoUrl;
      }
      if (formStatus) {
        formStatus.classList.remove('hidden');
      }

      // Open default email client with pre-filled inquiry
      const tempLink = document.createElement('a');
      tempLink.href = mailtoUrl;
      tempLink.style.display = 'none';
      document.body.appendChild(tempLink);
      tempLink.click();
      tempLink.remove();

      showToast(`Opening your email app to send to ${CONTACT_EMAIL}`);
    });
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
        showToast(`Copied ${CONTACT_EMAIL}`);
      } catch {
        showToast(`Email: ${CONTACT_EMAIL}`);
      }
    });
  }

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.toggle('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
    });

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if (window.lucide) {
    window.lucide.createIcons();
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(err => {
        console.warn('ServiceWorker registration failed:', err);
      });
    });
  }
})();
