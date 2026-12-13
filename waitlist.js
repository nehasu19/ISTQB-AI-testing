// Waitlist overlay for gated chapters. Soft gate by the owner's choice: the content is still in the page source.
(() => {
  // Production webhook: the workflow must be active and allow this site's origin (CORS) and the Authorization header.
  const WEBHOOK = 'https://platform.clawchat.co/webhook/7c03a7d3-ec36-44ee-a386-472945e4c90a';
  // Public by the owner's choice: anyone can read this token in the page source.
  const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTc5NzIzODMwNH0.KTT3LhpXKnwZxYkzaGuDeahW7VAdvgRJifcydpBwPyY';
  const KEY = 'ctai-waitlist';
  try { if (localStorage.getItem(KEY)) return; } catch (e) { /* storage blocked: show the form */ }

  const main = document.querySelector('main');
  const unlock = () => {
    main.inert = false;
    document.documentElement.classList.remove('wl-locked');
    box.remove();
  };
  main.inert = true;
  document.documentElement.classList.add('wl-locked');

  const box = document.createElement('div');
  box.className = 'wl';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-labelledby', 'wl-title');
  box.innerHTML = `
    <form class="wl-card">
      <p class="wl-kicker">Early access</p>
      <h2 id="wl-title">Join the waitlist to open Chapter 3 and the next chapters</h2>
      <p>Chapters 1 and 2 stay free and open. Leave your email to unlock Chapter 3 now, and hear first when new chapters and live examples are ready.</p>
      <label>Email <input type="email" name="email" required autocomplete="email"></label>
      <label>Name <span class="wl-opt">(optional)</span> <input type="text" name="fullname" autocomplete="name" maxlength="100"></label>
      <label class="wl-consent"><input type="checkbox" name="consent" required> <span>I agree that my email and name are stored to manage the waitlist and to email me about this course. I can ask for deletion at any time. <a href="privacy.html" target="_blank">Privacy notice</a></span></label>
      <button type="submit">Join the waitlist &rarr;</button>
      <p class="wl-msg" role="status"></p>
      <p class="wl-back"><a href="index.html">&larr; Back to all chapters</a></p>
    </form>`;
  document.body.append(box);

  const form = box.querySelector('form');
  const msg = box.querySelector('.wl-msg');
  const btn = form.querySelector('button');
  form.elements.email.focus();

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    btn.disabled = true;
    msg.textContent = 'Saving…';
    // The Authorization header makes the browser send a CORS preflight first; the webhook allows it.
    const body = new URLSearchParams({
      email: form.elements.email.value.trim(),
      name: form.elements.fullname.value.trim(),
      page: location.pathname,
      consent: 'yes',
      joined_at: new Date().toISOString(),
    });
    try {
      const res = await fetch(WEBHOOK, { method: 'POST', headers: { Authorization: 'Bearer ' + TOKEN }, body });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      try { localStorage.setItem(KEY, new Date().toISOString()); } catch (e2) { /* unlock this visit only */ }
      unlock();
    } catch (err) {
      msg.textContent = 'Sorry, your sign-up could not be saved. Please try again in a moment.';
      btn.disabled = false;
    }
  });
})();
