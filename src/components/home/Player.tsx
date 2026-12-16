import React, { useState } from 'react';
import { MUSIC_TRACKS, type MusicTrackEntry } from '@/lib/site';
import { VinylPlayer } from '../vinyl-player/vinyl-player';

function Player({ tracks }: { tracks?: readonly MusicTrackEntry[] }) {
  const list = tracks && tracks.length > 0 ? tracks : MUSIC_TRACKS;
  const [trackIndex, setTrackIndex] = useState(0);
  const safeIndex = Math.min(trackIndex, Math.max(list.length - 1, 0));
  const currentTrack = list[safeIndex];

  if (!currentTrack) return null;

  const prevTrack = () => setTrackIndex((i) => Math.max(i - 1, 0));
  const nextTrack = () => {
    setTrackIndex((i) => (i + 1) % list.length);
  };

  return (
    <div className="mt-7 border-t border-dashed border-border/80 pt-6">
      <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-6">
        <VinylPlayer
          key={currentTrack.slug || currentTrack.audioUrl}
          title={currentTrack.title}
          artist={currentTrack.artist}
          artwork={currentTrack.artworkUrl}
          audioSrc={currentTrack.audioUrl}
          originalUrl={currentTrack.originalUrl ?? undefined}
          visualPosition="right"
          visualProps={{
            className: 'mt-4 sm:mt-6 md:mt-0',
            height: 'clamp(220px, 48vw, 250px)',
            coverSize: 'clamp(140px, 35vw, 175px)',
            vinylSize: 'clamp(155px, 39vw, 195px)',
            vinylPeekOffset: 24,
            coverPushOffset: 6,
          }}
          controlsProps={{
            className: 'w-full min-w-0 pr-0 md:pr-4',
          }}
          hasPrev={safeIndex > 0}
          hasNext={safeIndex < list.length - 1}
          onPrev={prevTrack}
          onNext={nextTrack}
        />
      </div>
    </div>
  );
}

export default Player;
