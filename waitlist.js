// Waitlist for the ISTQB CT-AI Syllabus v2.0 course: the sign-up strip at the top of the home page.
(() => {
  // Production webhook: the workflow must be active and allow this site's origin (CORS) and the Authorization header.
  const WEBHOOK = 'https://platform.clawchat.co/webhook/7c03a7d3-ec36-44ee-a386-472945e4c90a';
  // Public by the owner's choice: anyone can read this token in the page source.
  const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTc5NzIzODMwNH0.KTT3LhpXKnwZxYkzaGuDeahW7VAdvgRJifcydpBwPyY';

  document.querySelectorAll('form.wl-v2').forEach((form) => {
    const msg = form.querySelector('.wl-msg');
    const btn = form.querySelector('button');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      btn.disabled = true;
      msg.textContent = 'Saving…';
      const body = new URLSearchParams({
        email: form.elements.email.value.trim(),
        list: 'ctai-v2.0',
        page: location.pathname,
        consent: 'yes',
        joined_at: new Date().toISOString(),
      });
      try {
        // The Authorization header makes the browser send a CORS preflight first; the webhook allows it.
        const res = await fetch(WEBHOOK, { method: 'POST', headers: { Authorization: 'Bearer ' + TOKEN }, body });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        form.innerHTML = '<p class="wl-done" role="status">Thanks! You are on the list. We will email you when the v2.0 course opens.</p>';
      } catch (err) {
        msg.textContent = 'Sorry, your sign-up could not be saved. Please try again in a moment.';
        btn.disabled = false;
      }
    });
  });
})();
