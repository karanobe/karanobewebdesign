/**
 * Small motion engine, no libraries.
 *
 *  data-in            adds .is-in once, when the element enters the screen
 *  data-p="enter"     --p goes 0 to 1 while the element rises into view
 *  data-p="through"   --p goes 0 to 1 while the element crosses the screen
 *  data-p="leave"     --p goes 0 to 1 while the element scrolls off the top
 *  data-p="stack"     same as through, for sticky panels in one parent
 *  data-count="41,100" counts between two numbers when it enters
 *
 * CSS reads --p. Without JS, or with reduced motion, --p falls back to 1 or 0
 * in the stylesheet and everything is simply visible.
 */
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (n: number) => Math.min(1, Math.max(0, n));

/* Entrances */
const seen = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('is-in');
      seen.unobserve(e.target);
      if (e.target instanceof HTMLElement && e.target.dataset.count) count(e.target);
    }
  },
  { rootMargin: '0px 0px -12% 0px' },
);
document.querySelectorAll('[data-in]').forEach((el) => seen.observe(el));

function count(el: HTMLElement) {
  const [from, to] = el.dataset.count!.split(',').map(Number);
  const box = el.closest<HTMLElement>('[data-dial]') ?? el;
  if (calm.matches) return;
  const t0 = performance.now();
  const step = (t: number) => {
    const k = clamp((t - t0 - 250) / 1500);
    const eased = 1 - Math.pow(1 - k, 4);
    const v = from + (to - from) * eased;
    el.textContent = String(Math.round(v));
    box.style.setProperty('--v', String(v / 100));
    if (k < 1) requestAnimationFrame(step);
  };
  el.textContent = String(from);
  box.style.setProperty('--v', String(from / 100));
  requestAnimationFrame(step);
}

/* Scroll progress. Only elements near the screen are measured. */
type Track = { el: HTMLElement; mode: string; last: number };
const tracks: Track[] = [...document.querySelectorAll<HTMLElement>('[data-p]')].map((el) => ({ el, mode: el.dataset.p!, last: -1 }));

function progress({ el, mode }: Track, vh: number) {
  if (mode === 'stack') {
    // A stuck element reports its stuck position, so work from the parent.
    let top = el.parentElement!.getBoundingClientRect().top;
    for (let s = el.previousElementSibling; s; s = s.previousElementSibling) top += (s as HTMLElement).offsetHeight;
    return clamp((vh - top) / (vh + el.offsetHeight));
  }
  const r = el.getBoundingClientRect();
  if (mode === 'leave') return clamp(-r.top / r.height);
  if (mode === 'enter') return clamp((vh * 0.95 - r.top) / (vh * 0.7));
  return clamp((vh - r.top) / (vh + r.height));
}

let queued = false;
function update() {
  queued = false;
  const vh = innerHeight;
  const next = tracks.map((t) => progress(t, vh)); // read everything first
  tracks.forEach((t, i) => {
    const v = Math.round(next[i] * 1000) / 1000;
    if (v === t.last) return;
    t.last = v;
    t.el.style.setProperty('--p', String(v));
  });
}
const queue = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(update);
};
function start() {
  if (calm.matches) {
    removeEventListener('scroll', queue);
    tracks.forEach((t) => ((t.last = -1), t.el.style.removeProperty('--p')));
    return;
  }
  addEventListener('scroll', queue, { passive: true });
  update();
}
addEventListener('resize', () => !calm.matches && queue());
calm.addEventListener('change', start);
start();

/* Header: solid once the page moves, hidden while reading down */
const head = document.querySelector<HTMLElement>('.head');
let lastY = scrollY;
addEventListener(
  'scroll',
  () => {
    if (!head) return;
    const y = scrollY;
    head.classList.toggle('is-solid', y > 24);
    if (Math.abs(y - lastY) > 6) {
      head.classList.toggle('is-away', y > lastY && y > 500 && !head.classList.contains('is-open'));
      lastY = y;
    }
  },
  { passive: true },
);
head?.classList.toggle('is-solid', scrollY > 24);

/* Mobile menu */
const toggle = document.querySelector<HTMLButtonElement>('.menu-btn');
const setMenu = (open: boolean) => {
  head?.classList.toggle('is-open', open);
  document.documentElement.classList.toggle('menu-open', open);
  toggle?.setAttribute('aria-expanded', String(open));
  if (toggle) toggle.textContent = open ? 'Close' : 'Menu';
};
toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
document.querySelectorAll('.menu a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});
matchMedia('(min-width: 860px)').addEventListener('change', (e) => e.matches && setMenu(false));
