// Your Upwork profile link. Paste it here once and every "Hire me" button uses it.
const UPWORK_PROFILE = '';

if (UPWORK_PROFILE) {
  document.querySelectorAll('.js-upwork').forEach((a) => {
    a.href = UPWORK_PROFILE;
    a.target = '_blank';
    a.rel = 'noopener';
  });
}

// Work filters. Each one has its own link, so you can send a client straight to it:
//   .../#thumbnails   .../#video   .../#elearning   (.../#work shows everything)
const LINKS = { thumbnails: 'thumb', video: 'video', elearning: 'elearn', 'e-learning': 'elearn', work: 'all' };
const NAMES = { thumb: 'thumbnails', video: 'video', elearn: 'elearning' };
const chips = document.querySelectorAll('.chip');
function filter(f) {
  chips.forEach((c) => c.classList.toggle('on', c.dataset.filter === f));
  document.querySelectorAll('.work').forEach((w) => w.classList.toggle('hide', f !== 'all' && w.dataset.cat !== f));
}
chips.forEach((chip) => chip.addEventListener('click', () => {
  const f = chip.dataset.filter;
  filter(f);
  history.replaceState(null, '', '#' + (NAMES[f] || 'work'));
}));
function fromLink() {
  let f = LINKS[location.hash.slice(1).toLowerCase()];
  if (!f) return;
  const chip = document.querySelector(`.chip[data-filter="${f}"]`);
  if (!chip || chip.hidden) f = 'all'; // a hidden section's link shows all the work
  filter(f);
  document.getElementById('work').scrollIntoView();
}
window.addEventListener('hashchange', fromLink);
fromLink();

// "Client work" tags in sage
document.querySelectorAll('.tag').forEach((t) => t.classList.toggle('client', /client|own channel/i.test(t.textContent)));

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
