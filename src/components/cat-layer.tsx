'use client';

import * as React from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';
import {
  getSkinSource,
  loadSkinSource,
  type OnekoSkin,
} from '@/lib/oneko/skins';
import { setCatsHidden } from '@/lib/oneko/pack';
import { parsePersistedPosition } from '@/lib/oneko/persistence';
import { cn } from '@/lib/utils';

const Oneko = dynamic(() => import('@/components/oneko'), { ssr: false });

const STORAGE_KEY = 'oneko:companion';
const STORAGE_EVENT = 'oneko:companion-change';
const ANIME_GIRL_SPRITE = '/sprites/anime-girl-oneko.png';

type CompanionOption =
  | { id: string; label: string; kind: 'skin'; skin: OnekoSkin }
  | { id: string; label: string; kind: 'custom'; spriteSrc: string };

const COMPANION_OPTIONS: readonly CompanionOption[] = [
  { id: 'classic', label: 'Classic Neko', kind: 'skin', skin: 'classic' },
  { id: 'calico', label: 'Calico', kind: 'skin', skin: 'calico' },
  { id: 'tora', label: 'Tora', kind: 'skin', skin: 'tora' },
  { id: 'siamese', label: 'Siamese', kind: 'skin', skin: 'siamese' },
  { id: 'catppuccin', label: 'Catppuccin', kind: 'skin', skin: 'catppuccin' },
  { id: 'vaporwave', label: 'Vaporwave', kind: 'skin', skin: 'vaporwave' },
  { id: 'valentine', label: 'Valentine', kind: 'skin', skin: 'valentine' },
  { id: 'ghost', label: 'Ghost', kind: 'skin', skin: 'ghost' },
  { id: 'baka', label: 'Baka', kind: 'custom', spriteSrc: ANIME_GIRL_SPRITE },
];

const OPTION_IDS = new Set(COMPANION_OPTIONS.map((o) => o.id));

function subscribeCompanion(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function getCompanionSnapshot(): string {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && OPTION_IDS.has(saved)) return saved;
  } catch {
    // Ignore storage access errors.
  }
  return 'classic';
}

function getCompanionServerSnapshot(): string {
  return 'classic';
}

function subscribePageLoader(callback: () => void) {
  window.addEventListener('page-loader:lock', callback);
  window.addEventListener('page-loader:unlock', callback);
  window.addEventListener('page-loader:done', callback);
  return () => {
    window.removeEventListener('page-loader:lock', callback);
    window.removeEventListener('page-loader:unlock', callback);
    window.removeEventListener('page-loader:done', callback);
  };
}

function getPageLoaderSnapshot(): boolean {
  return (
    document.documentElement.dataset.pageLoading === 'true' ||
    document.documentElement.dataset.pageLoaderActive === 'true'
  );
}

function getPageLoaderServerSnapshot(): boolean {
  return true;
}

export default function CatLayer() {
  const pathname = usePathname();
  const selectedId = React.useSyncExternalStore(
    subscribeCompanion,
    getCompanionSnapshot,
    getCompanionServerSnapshot,
  );
  const isLoaderVisible = React.useSyncExternalStore(
    subscribePageLoader,
    getPageLoaderSnapshot,
    getPageLoaderServerSnapshot,
  );
  const [pickerOpen, setPickerOpen] = React.useState(false);
  const [loadedSheets, setLoadedSheets] = React.useState<
    Record<string, string>
  >({});

  // Keep Oneko visible and clamped inside the viewport across route changes and resizes.
  React.useEffect(() => {
    setCatsHidden(false);
    try {
      const raw = window.localStorage.getItem('oneko');
      if (raw !== null && !parsePersistedPosition(JSON.parse(raw))) {
        window.localStorage.removeItem('oneko');
      }
    } catch {
      try {
        window.localStorage.removeItem('oneko');
      } catch {
        // Ignore storage access errors.
      }
    }
    const el = document.querySelector<HTMLElement>('[data-oneko-cat]');
    if (el) {
      el.style.visibility = 'visible';
      el.style.opacity = '1';
      el.style.display = 'block';
    }
  }, [pathname]);

  // Load preview sprite sheets asynchronously when the picker opens.
  React.useEffect(() => {
    if (!pickerOpen) return;
    let active = true;

    for (const option of COMPANION_OPTIONS) {
      if (option.kind !== 'skin' || getSkinSource(option.skin)) continue;
      void loadSkinSource(option.skin).then(
        (url) => {
          if (!active) return;
          setLoadedSheets((prev) =>
            prev[option.id] === url ? prev : { ...prev, [option.id]: url },
          );
        },
        () => {},
      );
    }

    return () => {
      active = false;
    };
  }, [pickerOpen]);

  // Open picker on right-click (or long-press on touch) on the Oneko sprite.
  React.useEffect(() => {
    let longPressTimer: number | null = null;
    let pressStart: { x: number; y: number } | null = null;

    const clearLongPress = () => {
      if (longPressTimer !== null) {
        window.clearTimeout(longPressTimer);
        longPressTimer = null;
      }
      pressStart = null;
    };

    const onContextMenu = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element) || !target.closest('[data-oneko-cat]')) {
        return;
      }
      event.preventDefault();
      clearLongPress();
      setPickerOpen(true);
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') return;
      const target = event.target;
      if (!(target instanceof Element) || !target.closest('[data-oneko-cat]')) {
        return;
      }
      clearLongPress();
      pressStart = { x: event.clientX, y: event.clientY };
      longPressTimer = window.setTimeout(() => {
        longPressTimer = null;
        pressStart = null;
        setPickerOpen(true);
      }, 480);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!pressStart) return;
      if (
        Math.hypot(event.clientX - pressStart.x, event.clientY - pressStart.y) >
        10
      ) {
        clearLongPress();
      }
    };

    document.addEventListener('contextmenu', onContextMenu);
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('pointermove', onPointerMove);
    document.addEventListener('pointerup', clearLongPress);
    document.addEventListener('pointercancel', clearLongPress);

    return () => {
      clearLongPress();
      document.removeEventListener('contextmenu', onContextMenu);
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerup', clearLongPress);
      document.removeEventListener('pointercancel', clearLongPress);
    };
  }, []);

  // Close picker on Escape.
  React.useEffect(() => {
    if (!pickerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPickerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pickerOpen]);

  const handleSelect = (option: CompanionOption) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, option.id);
      window.dispatchEvent(new Event(STORAGE_EVENT));
    } catch {
      // Ignore storage access errors.
    }
    setPickerOpen(false);
  };

  const selectedOption =
    COMPANION_OPTIONS.find((o) => o.id === selectedId) ?? COMPANION_OPTIONS[0];
  const activeSpriteUrl =
    selectedOption.kind === 'custom'
      ? selectedOption.spriteSrc
      : (getSkinSource(selectedOption.skin) ??
        loadedSheets[selectedOption.id] ??
        getSkinSource('classic'));

  // Preload active non-classic skin immediately on mount/selection so the sprite is never blank.
  React.useEffect(() => {
    if (selectedOption.kind !== 'skin') return;
    if (getSkinSource(selectedOption.skin)) return;
    let active = true;
    void loadSkinSource(selectedOption.skin).then(
      (url) => {
        if (!active) return;
        setLoadedSheets((prev) =>
          prev[selectedOption.id] === url
            ? prev
            : { ...prev, [selectedOption.id]: url },
        );
      },
      () => {},
    );
    return () => {
      active = false;
    };
  }, [selectedOption]);

  return (
    <>
      <Oneko
        skin={selectedOption.kind === 'skin' ? selectedOption.skin : 'classic'}
        spriteSrc={activeSpriteUrl}
        scale={selectedOption.id === 'baka' ? 1.35 : 1}
        zIndex={2147483646}
        followCursor={!isLoaderVisible}
        followDistance={64}
        reducedMotion="rest"
        bubbleText="purr patrol"
        bubbleEnabled={false}
        perchOnHover
        pettable
        grabbable
        napWhileTyping
      />

      {pickerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="choose-baka-title"
          onClick={() => setPickerOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-[214px] rounded-xl border border-neutral-200/90 bg-background/95 px-4 pt-5 pb-4 shadow-2xl backdrop-blur-md dark:border-neutral-800 dark:bg-[#111113]/95"
          >
            <button
              type="button"
              onClick={() => setPickerOpen(false)}
              aria-label="Close Choose Baka"
              className="absolute top-2.5 right-2.5 inline-flex size-6 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-neutral-100 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:hover:bg-neutral-800/80"
            >
              <X className="size-3.5" />
            </button>

            <h2
              id="choose-baka-title"
              className="mb-3 text-center font-sans text-sm font-semibold tracking-tight text-foreground"
            >
              Choose Baka
            </h2>

            <div className="grid grid-cols-3 gap-1.5">
              {COMPANION_OPTIONS.map((option) => {
                const isSelected = option.id === selectedOption.id;
                const url =
                  option.kind === 'custom'
                    ? option.spriteSrc
                    : (getSkinSource(option.skin) ?? loadedSheets[option.id]);

                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleSelect(option)}
                    aria-label={option.label}
                    aria-pressed={isSelected}
                    title={option.label}
                    className={cn(
                      'group relative flex aspect-square cursor-pointer items-center justify-center rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      isSelected
                        ? 'border-neutral-400 bg-neutral-100 dark:border-neutral-600 dark:bg-white/10'
                        : 'border-transparent bg-neutral-100/50 hover:border-neutral-300 hover:bg-neutral-100 dark:bg-white/[0.03] dark:hover:border-neutral-800 dark:hover:bg-white/[0.07]',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="block size-8 origin-center scale-[1.08] transition-transform duration-150 group-hover:scale-[1.22]"
                      style={{
                        backgroundImage: url
                          ? `url(${JSON.stringify(url)})`
                          : undefined,
                        backgroundPosition: '-96px -96px',
                        backgroundSize: '256px 128px',
                        backgroundRepeat: 'no-repeat',
                        imageRendering: 'pixelated',
                      }}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
