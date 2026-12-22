/**
 * Hands the static loading screen (#boot in index.html) over to the app:
 * its name and job title glide onto the hero's [data-boot-target] elements, then the screen is removed.
 * Falls back to a plain fade when that move wouldn't land on screen (no hero, reduced motion, deep link).
 */

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const MOVE_MS = 800;
/** Keep the name on screen long enough to read, even when the app loads instantly. */
const MIN_VISIBLE_MS = 600;

let started = false;

const fade = (el: Element, ms: number): Animation =>
  el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms, easing: 'ease', fill: 'forwards' });

const done = (a: Animation | undefined): Promise<unknown> => a?.finished.catch(() => undefined) ?? Promise.resolve();

const lineCount = (el: HTMLElement): number =>
  Math.round(el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight));

const fontScale = (from: HTMLElement, to: HTMLElement): number =>
  parseFloat(getComputedStyle(to).fontSize) / parseFloat(getComputedStyle(from).fontSize);

/** Ends the copy's fade-in and, where the hero wraps differently (narrow screens), rewraps it to the hero's width. */
function settle(from: HTMLElement, to: HTMLElement): void {
  from.getAnimations().forEach((a) => a.finish());
  if (lineCount(from) !== lineCount(to)) {
    const width = to.getBoundingClientRect().width / fontScale(from, to);
    Object.assign(from.style, { width: `${width}px`, whiteSpace: 'normal', textAlign: 'left' });
  }
}

/** Translate onto the target's top-left corner and scale by the font-size ratio. */
function flyTo(from: HTMLElement, to: HTMLElement): Animation {
  const a = from.getBoundingClientRect();
  const b = to.getBoundingClientRect();
  from.style.transformOrigin = '0 0';
  return from.animate(
    [{ transform: 'none' }, { transform: `translate(${b.left - a.left}px, ${b.top - a.top}px) scale(${fontScale(from, to)})` }],
    { duration: MOVE_MS, easing: EASE, fill: 'forwards' },
  );
}

export async function handoffBoot(): Promise<void> {
  const boot = document.getElementById('boot');
  if (!boot || started) return;
  started = true; // StrictMode runs effects twice

  const name = document.querySelector<HTMLElement>('[data-boot-target="name"]');
  const role = document.querySelector<HTMLElement>('[data-boot-target="role"]');
  const bootName = boot.querySelector<HTMLElement>('[data-boot="name"]');
  const bootRole = boot.querySelector<HTMLElement>('[data-boot="role"]');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Only fly when the hero is what the visitor is looking at
  if (reduceMotion || !name || !bootName || window.scrollY > 0 || location.hash) {
    await done(fade(boot, 300));
    boot.remove();
    return;
  }

  // Measure with the real fonts, and give the name a moment on screen
  await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 800))]);
  await new Promise((r) => setTimeout(r, Math.max(0, MIN_VISIBLE_MS - performance.now())));

  const bar = boot.querySelector('.boot-bar');
  if (bar) fade(bar, 200);
  boot.animate([{ backgroundColor: getComputedStyle(boot).backgroundColor }, { backgroundColor: 'transparent' }], {
    duration: MOVE_MS,
    easing: EASE,
    fill: 'forwards',
  });
  // Settle every copy before measuring any: a rewrap changes the block's height and shifts its neighbour
  const pairs: [HTMLElement, HTMLElement][] = [[bootName, name]];
  if (bootRole && role) pairs.push([bootRole, role]);
  pairs.forEach(([from, to]) => settle(from, to));
  await Promise.all([
    ...pairs.map(([from, to]) => done(flyTo(from, to))),
    done(bootRole && !role ? fade(bootRole, 300) : undefined),
  ]);

  // Hand the highlight's sheen over at the same point so the gradient doesn't jump
  const sheen = (el: Element | null | undefined): Animation | undefined => el?.getAnimations()[0];
  const from = sheen(bootRole?.querySelector('.boot-hl'));
  const to = sheen(role?.querySelector('span'));
  if (from && to) to.currentTime = from.currentTime;

  // Show the real text underneath, then cross-fade the copies away (hides any line-wrap difference)
  boot.setAttribute('data-landed', '');
  await done(fade(boot, 180));
  boot.remove();
}
