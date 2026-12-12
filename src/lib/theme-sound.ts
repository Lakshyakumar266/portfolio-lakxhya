import { SOUND_ASSETS, type SoundAssetId } from '@/lib/sound-assets';

const DEFAULT_MUSIC_URL = '/audio/shikanoko.mp3';

let audioCtx: AudioContext | null = null;
let rawBufferPromise: Promise<ArrayBuffer | null> | null = null;
let decodedBuffer: AudioBuffer | null = null;
let cachedMusicUrl: string | null = null;

interface ActivePlayback {
  stop: () => void;
}

let activePlayback: ActivePlayback | null = null;

function getAudioContext(shouldResume = true): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (shouldResume && audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return audioCtx;
}

function createNoiseBuffer(ctx: AudioContext, seconds: number): AudioBuffer {
  const length = Math.max(1, Math.floor(ctx.sampleRate * seconds));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

/**
 * Schedules a synthesized transition IN whoosh + pop at `startTime`.
 */
function scheduleTransitionInSfx(
  ctx: AudioContext,
  master: GainNode,
  startTime: number,
) {
  // Airy upward whoosh
  const noise = ctx.createBufferSource();
  noise.buffer = createNoiseBuffer(ctx, 0.28);

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.setValueAtTime(2.2, startTime);
  filter.frequency.setValueAtTime(260, startTime);
  filter.frequency.exponentialRampToValueAtTime(2400, startTime + 0.22);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.0001, startTime);
  noiseGain.gain.linearRampToValueAtTime(0.28, startTime + 0.05);
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.25);

  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(master);
  noise.start(startTime);
  noise.stop(startTime + 0.27);

  // Bright pop + sparkle chime
  const osc = ctx.createOscillator();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(523.25, startTime); // C5
  osc.frequency.exponentialRampToValueAtTime(1046.5, startTime + 0.14); // C6

  const oscGain = ctx.createGain();
  oscGain.gain.setValueAtTime(0.0001, startTime);
  oscGain.gain.linearRampToValueAtTime(0.18, startTime + 0.02);
  oscGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.2);

  osc.connect(oscGain);
  oscGain.connect(master);
  osc.start(startTime);
  osc.stop(startTime + 0.22);
}

/**
 * Schedules a synthesized transition OUT whoosh + resolve chime at `outTime`.
 */
function scheduleTransitionOutSfx(
  ctx: AudioContext,
  master: GainNode,
  outTime: number,
  toDark: boolean,
) {
  // Sweep out whoosh as the mask expands to full viewport
  const noise = ctx.createBufferSource();
  noise.buffer = createNoiseBuffer(ctx, 0.36);

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.setValueAtTime(1.8, outTime);
  filter.frequency.setValueAtTime(2200, outTime);
  filter.frequency.exponentialRampToValueAtTime(320, outTime + 0.3);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.0001, outTime);
  noiseGain.gain.linearRampToValueAtTime(0.26, outTime + 0.06);
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, outTime + 0.34);

  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(master);
  noise.start(outTime);
  noise.stop(outTime + 0.36);

  // Two-note chime resolve (ascends for light, settles for dark)
  const notes = toDark ? [987.77, 659.25] : [783.99, 1174.66];
  notes.forEach((freq, idx) => {
    const t = outTime + 0.08 + idx * 0.07;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.16, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);

    osc.connect(g);
    g.connect(master);
    osc.start(t);
    osc.stop(t + 0.24);
  });
}

/**
 * Fetches the transition music into memory so the first toggle plays immediately.
 */
export function preloadThemeAudio(musicUrl: string = DEFAULT_MUSIC_URL) {
  if (typeof window === 'undefined') return;
  if (cachedMusicUrl === musicUrl && rawBufferPromise) return;

  cachedMusicUrl = musicUrl;
  decodedBuffer = null;
  rawBufferPromise = fetch(musicUrl)
    .then((res) => (res.ok ? res.arrayBuffer() : null))
    .catch(() => null);
}

/**
 * Stops any currently active theme transition audio.
 */
export function stopThemeTransitionSound() {
  if (activePlayback) {
    activePlayback.stop();
    activePlayback = null;
  }
}

/**
 * Plays a crisp tactile glitch-shutter SFX when toggling the profile avatar.
 */
export function playAvatarToggleSfx() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.42, now);
  master.connect(ctx.destination);

  // Subtle crisp shutter transient
  const noise = ctx.createBufferSource();
  noise.buffer = createNoiseBuffer(ctx, 0.08);

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(2200, now);
  filter.Q.setValueAtTime(2.0, now);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.28, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);

  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(master);
  noise.start(now);
  noise.stop(now + 0.08);

  // Quick two-step digital pop
  const blip = ctx.createOscillator();
  blip.type = 'triangle';
  blip.frequency.setValueAtTime(660, now);
  blip.frequency.setValueAtTime(990, now + 0.045);

  const blipGain = ctx.createGain();
  blipGain.gain.setValueAtTime(0.0001, now);
  blipGain.gain.linearRampToValueAtTime(0.22, now + 0.01);
  blipGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

  blip.connect(blipGain);
  blipGain.connect(master);
  blip.start(now);
  blip.stop(now + 0.13);
}

export const ACTIVE_CLICK_SFX: SoundAssetId = 'click-004';

const sfxBufferCache = new Map<SoundAssetId, AudioBuffer>();
const sfxBufferPromises = new Map<SoundAssetId, Promise<AudioBuffer | null>>();

async function ensureSfxBuffer(
  ctx: AudioContext,
  id: SoundAssetId,
): Promise<AudioBuffer | null> {
  const cached = sfxBufferCache.get(id);
  if (cached) return cached;

  const inflight = sfxBufferPromises.get(id);
  if (inflight) return inflight;

  const promise = (async () => {
    try {
      const dataUri = SOUND_ASSETS[id].dataUri;
      const base64 = dataUri.split(',')[1] ?? '';
      const binary = atob(base64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      const decoded = await ctx.decodeAudioData(bytes.buffer.slice(0));
      sfxBufferCache.set(id, decoded);
      return decoded;
    } catch {
      return null;
    } finally {
      sfxBufferPromises.delete(id);
    }
  })();

  sfxBufferPromises.set(id, promise);
  return promise;
}

/**
 * Pre-decodes one or more sound assets into memory without triggering autoplay.
 */
export function preloadSfx(
  ids: SoundAssetId | SoundAssetId[] = ACTIVE_CLICK_SFX,
) {
  const ctx = getAudioContext(false);
  if (!ctx) return;
  const list = Array.isArray(ids) ? ids : [ids];
  for (const id of list) {
    void ensureSfxBuffer(ctx, id);
  }
}

/**
 * Plays a preloaded sound asset from `SOUND_ASSETS`.
 */
export function playSfx(
  id: SoundAssetId,
  options: { volume?: number; playbackRate?: number } = {},
) {
  const ctx = getAudioContext(true);
  if (!ctx) return;

  const { volume = 0.35, playbackRate = 1 } = options;

  const trigger = (buffer: AudioBuffer) => {
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    source.buffer = buffer;
    source.playbackRate.value = playbackRate;
    gain.gain.value = volume;
    source.connect(gain);
    gain.connect(ctx.destination);
    source.start(0);
  };

  const cached = sfxBufferCache.get(id);
  if (cached && ctx.state === 'running') {
    trigger(cached);
    return;
  }

  void ensureSfxBuffer(ctx, id).then((buffer) => {
    if (!buffer) return;
    if (ctx.state === 'suspended') {
      void ctx
        .resume()
        .then(() => trigger(buffer))
        .catch(() => {});
    } else {
      trigger(buffer);
    }
  });
}

/**
 * Pre-decodes the active click SFX (`ACTIVE_CLICK_SFX`) on mount.
 */
export function preloadClickSfx() {
  preloadSfx(ACTIVE_CLICK_SFX);
}

/**
 * Plays the active mouse-click SFX (`click-004`).
 */
export function playClickSfx() {
  playSfx(ACTIVE_CLICK_SFX, { volume: 0.35 });
}

/**
 * Plays transition IN SFX, anime meme background music synced to `durationMs`,
 * and transition OUT SFX as the GIF animation completes.
 */
export async function playThemeTransitionSound(options: {
  durationMs: number;
  toDark: boolean;
  musicUrl?: string;
}) {
  const { durationMs, toDark, musicUrl = DEFAULT_MUSIC_URL } = options;
  stopThemeTransitionSound();

  const ctx = getAudioContext();
  if (!ctx) return;

  const durationSec = Math.max(0.6, durationMs / 1000);
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.85, ctx.currentTime);
  master.connect(ctx.destination);

  let stopped = false;
  let fallbackAudio: HTMLAudioElement | null = null;
  let fallbackFadeTimer: number | null = null;

  const currentPlayback: ActivePlayback = {
    stop: () => {
      stopped = true;
      if (fallbackFadeTimer !== null) {
        window.clearInterval(fallbackFadeTimer);
        fallbackFadeTimer = null;
      }
      if (fallbackAudio) {
        fallbackAudio.pause();
        fallbackAudio.src = '';
        fallbackAudio = null;
      }
      try {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.02);
      } catch {
        // Ignore teardown errors on closed AudioContext.
      }
    },
  };
  activePlayback = currentPlayback;

  const now = ctx.currentTime;
  scheduleTransitionInSfx(ctx, master, now);

  const outLeadSec = Math.min(0.28, durationSec * 0.14);
  const outStart = now + Math.max(0.2, durationSec - outLeadSec);
  scheduleTransitionOutSfx(ctx, master, outStart, toDark);

  // Decode and play music buffer; fall back to HTMLAudioElement if not yet decoded.
  if (cachedMusicUrl !== musicUrl || !rawBufferPromise) {
    preloadThemeAudio(musicUrl);
  }

  let buffer = decodedBuffer;
  if (!buffer && rawBufferPromise) {
    const raw = await rawBufferPromise;
    if (stopped) return;
    if (raw) {
      try {
        buffer = await ctx.decodeAudioData(raw.slice(0));
        if (cachedMusicUrl === musicUrl) {
          decodedBuffer = buffer;
        }
      } catch {
        buffer = null;
      }
    }
  }

  if (stopped) return;

  if (buffer) {
    const musicStart = Math.max(ctx.currentTime, now + 0.03);
    const elapsed = musicStart - now;
    const playDuration = Math.max(0.3, durationSec - elapsed);
    const fadeIn = Math.min(0.16, playDuration * 0.2);
    const fadeOut = Math.min(0.34, playDuration * 0.25);

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = buffer.duration < playDuration;

    const musicGain = ctx.createGain();
    musicGain.gain.setValueAtTime(0.0001, musicStart);
    musicGain.gain.linearRampToValueAtTime(0.42, musicStart + fadeIn);
    musicGain.gain.setValueAtTime(
      0.42,
      Math.max(musicStart + fadeIn, musicStart + playDuration - fadeOut),
    );
    musicGain.gain.exponentialRampToValueAtTime(
      0.0001,
      musicStart + playDuration,
    );

    src.connect(musicGain);
    musicGain.connect(master);
    src.start(musicStart);
    src.stop(musicStart + playDuration + 0.02);
  } else {
    // Fallback if fetch/decode failed or was slow on the first click
    const audio = new Audio(musicUrl);
    audio.volume = 0.05;
    fallbackAudio = audio;
    void audio.play().catch(() => {});

    const startedAt = performance.now();
    fallbackFadeTimer = window.setInterval(() => {
      if (stopped || !fallbackAudio) return;
      const elapsedMs = performance.now() - startedAt;
      const remainingMs = durationMs - elapsedMs;
      if (remainingMs <= 0) {
        currentPlayback.stop();
        return;
      }
      if (elapsedMs < 180) {
        fallbackAudio.volume = Math.min(0.42, (elapsedMs / 180) * 0.42);
      } else if (remainingMs < 320) {
        fallbackAudio.volume = Math.max(0.01, (remainingMs / 320) * 0.42);
      } else {
        fallbackAudio.volume = 0.42;
      }
    }, 30);
  }
}
