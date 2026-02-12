import React, { createContext, useContext, useMemo, useRef, useState } from "react";
import { getStreamUrl } from "../api/client";

const PlayerContext = createContext(null);

// PUBLIC_INTERFACE
export function PlayerProvider({ children }) {
  /** Provides global audio playback state. */
  const audioRef = useRef(null);
  const [current, setCurrent] = useState(null);

  const value = useMemo(
    () => ({
      audioRef,
      current,
      // PUBLIC_INTERFACE
      playSong(song) {
        /** Set and play a given song object. */
        setCurrent(song);
        const el = audioRef.current;
        if (el) {
          el.src = song.stream_url || getStreamUrl(song.id);
          // Play can be blocked by browser policies; ignore error and let user press play
          el.play().catch(() => {});
        }
      },
      // PUBLIC_INTERFACE
      stop() {
        /** Stop playback and clear current track. */
        const el = audioRef.current;
        if (el) {
          el.pause();
          el.currentTime = 0;
        }
        setCurrent(null);
      },
    }),
    [current]
  );

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

// PUBLIC_INTERFACE
export function usePlayer() {
  /** Hook to access player context. */
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used within PlayerProvider");
  return ctx;
}
