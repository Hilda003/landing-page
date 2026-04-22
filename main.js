/* ============================================================
   WorthIt? — main.js
   Handles:
     • Scroll-reveal observer
     • Waitlist form submission & validation
   ============================================================ */

/* ---------- Scroll Reveal ---------- */
(function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  reveals.forEach((el) => observer.observe(el));
})();


/* ---------- Waitlist Form ---------- */
(function initWaitlistForm() {
  const emailInput  = document.getElementById('email-input');
  const waitlistForm = document.getElementById('waitlist-form');
  const successMsg  = document.getElementById('success-msg');

  function isValidEmail(value) {
    return value && value.includes('@');
  }

  function showError() {
    emailInput.classList.add('email-input--error');
  }

  function clearError() {
    emailInput.classList.remove('email-input--error');
  }

  function handleSubmit() {
    clearError();

    if (!isValidEmail(emailInput.value)) {
      showError();
      return;
    }

    // Hide the form, show the success message
    waitlistForm.classList.add('hidden');
    successMsg.classList.remove('hidden');
    // Trigger the reveal animation on the next tick
    requestAnimationFrame(() => successMsg.classList.add('visible'));
  }

  // Button click
  document.getElementById('waitlist-submit').addEventListener('click', handleSubmit);

  // Enter key
  emailInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleSubmit();
  });

  // Clear error on input
  emailInput.addEventListener('input', clearError);
})();
