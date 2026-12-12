import { useEffect, useRef } from 'react';

/** Soften sprite changes without affecting movement, scale, or the selected tint. */
export function useSpriteAppearance(
  elRef: { current: HTMLElement | null },
  /** Undefined while a skin loads; the current sheet stays until the next one is ready. */
  source: string | undefined,
  hueRotate = 0,
) {
  const previous = useRef<{
    el: HTMLElement;
    source: string;
    filter: string;
  } | null>(null);
  const transition = useRef<Animation | null>(null);

  // Check the element too: the animation engine can remount its DOM independently.
  useEffect(() => {
    const el = elRef.current;
    if (!el || !source) return;
    const filter = hueRotate ? `hue-rotate(${hueRotate}deg)` : 'none';
    const last = previous.current;
    if (last?.el === el && last.source === source && last.filter === filter)
      return;

    transition.current?.cancel();
    transition.current = null;
    el.style.backgroundImage = `url(${JSON.stringify(source)})`;
    el.style.filter = filter;
    previous.current = { el, source, filter };
  });

  useEffect(() => () => transition.current?.cancel(), []);
}
