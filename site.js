// Mobile menu
const btn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');
btn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});

// Open / closed right now, in store time (America/New_York), whatever the visitor's own timezone
const status = document.querySelector('.status');
if (status) {
  const toMin = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
  const label = s => { const h = Number(s.split(':')[0]); return (h % 12 || 12) + (h < 12 ? 'am' : 'pm'); };
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
  const get = t => Number(parts.find(p => p.type === t).value);
  const mins = get('hour') * 60 + get('minute');
  const open = status.dataset.open, close = status.dataset.close;
  const isOpen = mins >= toMin(open) && mins < toMin(close);
  status.textContent = isOpen ? `Open now until ${label(close)}` : `Closed, opens at ${label(open)}`;
  status.classList.add(isOpen ? 'is-open' : 'is-closed');
}

// 21+ age gate: asked once, remembered for 30 days.
// window.name is the fallback for pages opened straight from disk (file://),
// where some browsers keep localStorage separate per page.
const gate = document.getElementById('agegate');
let ok = window.name.includes('sl-age-ok');
try { ok = ok || Date.now() < Number(localStorage.getItem('sl-age-ok') || 0); } catch (e) {}
if (!ok) {
  gate.hidden = false;
  document.getElementById('ag-yes').addEventListener('click', () => {
    try { localStorage.setItem('sl-age-ok', Date.now() + 30 * 864e5); } catch (e) {}
    window.name += ' sl-age-ok';
    gate.hidden = true;
  });
}

const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Carousel arrows
document.querySelectorAll('[data-scroll]').forEach(b => {
  b.addEventListener('click', () => {
    const track = document.getElementById(b.dataset.scroll);
    track.scrollBy({ left: b.dataset.dir * track.clientWidth * 0.8, behavior: calm ? 'auto' : 'smooth' });
  });
});
