const LOCK_EVENT = 'theme-transition:lock';
const UNLOCK_EVENT = 'theme-transition:unlock';

const SCROLL_KEYS = new Set([
  ' ',
  'Spacebar',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  'ArrowUp',
  'ArrowDown',
]);

let activeToken = 0;
let isLocked = false;
let savedPaddingRight: string | null = null;
let listenersAttached = false;

function preventScrollEvent(event: Event) {
  event.preventDefault();
}

function preventScrollKey(event: KeyboardEvent) {
  if (event.altKey) return;
  if (!SCROLL_KEYS.has(event.key)) return;

  const target = event.target;
  if (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      target.tagName === 'INPUT' ||
      target.tagName === 'TEXTAREA' ||
      target.tagName === 'SELECT')
  ) {
    return;
  }

  event.preventDefault();
}

function attachListeners() {
  if (listenersAttached) return;
  window.addEventListener('wheel', preventScrollEvent, {
    passive: false,
    capture: true,
  });
  window.addEventListener('touchmove', preventScrollEvent, {
    passive: false,
    capture: true,
  });
  window.addEventListener('keydown', preventScrollKey, { capture: true });
  listenersAttached = true;
}

function detachListeners() {
  if (!listenersAttached) return;
  window.removeEventListener('wheel', preventScrollEvent, { capture: true });
  window.removeEventListener('touchmove', preventScrollEvent, {
    capture: true,
  });
  window.removeEventListener('keydown', preventScrollKey, { capture: true });
  listenersAttached = false;
}

/**
 * Locks page scrolling while a theme View Transition is running, returning a
 * token that must be passed to `unlockThemeScroll` when the transition ends.
 */
export function lockThemeScroll(): number {
  const token = ++activeToken;
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return token;
  }

  if (!isLocked) {
    isLocked = true;
    const html = document.documentElement;
    const prevClientWidth = html.clientWidth;
    const hasScrollbar = window.innerWidth > prevClientWidth;

    savedPaddingRight = html.style.paddingRight;
    html.dataset.themeTransitioning = 'true';

    if (hasScrollbar) {
      html.dataset.themeScrollGutter = 'true';
      const widthDiff = html.clientWidth - prevClientWidth;
      if (widthDiff > 0) {
        const computedPadding =
          Number.parseFloat(getComputedStyle(html).paddingRight) || 0;
        html.style.paddingRight = `${computedPadding + widthDiff}px`;
      }
    }

    attachListeners();
    window.dispatchEvent(new Event(LOCK_EVENT));
  }

  return token;
}

/**
 * Releases the scroll lock if `token` is still the most recent active transition.
 */
export function unlockThemeScroll(token: number): void {
  if (token !== activeToken || !isLocked) return;
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    isLocked = false;
    return;
  }

  isLocked = false;
  const html = document.documentElement;
  delete html.dataset.themeTransitioning;
  delete html.dataset.themeScrollGutter;

  if (savedPaddingRight) {
    html.style.paddingRight = savedPaddingRight;
  } else {
    html.style.removeProperty('padding-right');
  }
  savedPaddingRight = null;

  detachListeners();
  window.dispatchEvent(new Event(UNLOCK_EVENT));
}
