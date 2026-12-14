// Your Upwork profile link. Paste it here once and every "Hire me" button uses it.
const UPWORK_PROFILE = '';

if (UPWORK_PROFILE) {
  document.querySelectorAll('.js-upwork').forEach((a) => {
    a.href = UPWORK_PROFILE;
    a.target = '_blank';
    a.rel = 'noopener';
  });
}

// Work filters
const chips = document.querySelectorAll('.chip');
chips.forEach((chip) => chip.addEventListener('click', () => {
  chips.forEach((c) => c.classList.toggle('on', c === chip));
  const f = chip.dataset.filter;
  document.querySelectorAll('.work').forEach((w) => w.classList.toggle('hide', f !== 'all' && w.dataset.cat !== f));
}));

// "Client work" tags in sage
document.querySelectorAll('.tag').forEach((t) => t.classList.toggle('client', /client/i.test(t.textContent)));

document.getElementById('year').textContent = new Date().getFullYear();

// Clicking a piece opens the full-size image, unless the tile already links somewhere (a video or course).
document.querySelectorAll('.work').forEach((w) => {
  const img = w.querySelector('img');
  if (!img) return;
  const link = () => {
    if (w.hasAttribute('href') || !img.isConnected) return;
    w.href = img.getAttribute('src');
    w.target = '_blank';
    w.rel = 'noopener';
  };
  if (img.complete && img.naturalWidth) link(); else img.addEventListener('load', link);
});
