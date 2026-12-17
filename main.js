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

document.getElementById('year').textContent = new Date().getFullYear();

// Clicking a piece opens it in a viewer with a close button (and arrows between pieces).
// A tile with its own href (a video or course link) opens that link instead.
const box = document.createElement('div');
box.className = 'viewer';
box.hidden = true;
box.setAttribute('role', 'dialog');
box.setAttribute('aria-modal', 'true');
box.innerHTML = '<button class="v-close" aria-label="Close">×</button>'
  + '<button class="v-prev" aria-label="Previous">‹</button><button class="v-next" aria-label="Next">›</button>'
  + '<figure><img alt=""><figcaption></figcaption></figure>';
document.body.appendChild(box);
const vImg = box.querySelector('img'), vCap = box.querySelector('figcaption');
let list = [], at = 0, opener = null;

function viewable() {
  // Plain tiles, plus each image inside a redesign case (before, A, B).
  return [...document.querySelectorAll('.work:not(.case), .case .shot')].filter((w) => {
    const tile = w.closest('.work');
    return !tile.hidden && !tile.classList.contains('hide') && !w.hasAttribute('href') && w.querySelector('img')?.naturalWidth > 0;
  });
}
function show(i) {
  at = (i + list.length) % list.length;
  const w = list[at], img = w.querySelector('img');
  vImg.src = img.getAttribute('src');
  vImg.alt = img.alt;
  vCap.textContent = w.dataset.cap ? w.closest('.case').querySelector('h3').textContent + ' · ' + w.dataset.cap : w.querySelector('h3').textContent;
  box.querySelector('.v-prev').hidden = box.querySelector('.v-next').hidden = list.length < 2;
}
function open(w) {
  list = viewable();
  opener = w;
  show(list.indexOf(w));
  box.hidden = false;
  document.body.classList.add('no-scroll');
  box.querySelector('.v-close').focus();
}
function close() {
  box.hidden = true;
  document.body.classList.remove('no-scroll');
  if (opener) opener.focus();
}
document.querySelectorAll('.work:not(.case), .case .shot').forEach((w) => {
  if (w.hasAttribute('href')) return;
  w.tabIndex = 0;
  w.addEventListener('click', (e) => { if (w.querySelector('img')) { e.preventDefault(); open(w); } });
  w.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && w.querySelector('img')) { e.preventDefault(); open(w); } });
});
box.addEventListener('click', (e) => { if (e.target === box) close(); });
box.querySelector('.v-close').addEventListener('click', close);
box.querySelector('.v-prev').addEventListener('click', () => show(at - 1));
box.querySelector('.v-next').addEventListener('click', () => show(at + 1));
document.addEventListener('keydown', (e) => {
  if (box.hidden) return;
  if (e.key === 'Escape') close();
  if (e.key === 'ArrowLeft') show(at - 1);
  if (e.key === 'ArrowRight') show(at + 1);
});
