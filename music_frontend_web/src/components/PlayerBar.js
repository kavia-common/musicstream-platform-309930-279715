import React from "react";
import { usePlayer } from "../state/player";

// PUBLIC_INTERFACE
export function PlayerBar() {
  /** Bottom fixed player bar. */
  const { audioRef, current, stop } = usePlayer();

  return (
    <div className="ms-player">
      <div className="ms-playerInfo">
        <p className="ms-playerNow">{current ? current.title : "Nothing playing"}</p>
        <p className="ms-playerSub">{current ? `${current.artist}${current.album ? " • " + current.album : ""}` : "Pick a song to start listening."}</p>
      </div>

      <div className="ms-playerControls">
        {current ? (
          <button className="ms-miniBtn" onClick={stop}>
            Stop
          </button>
        ) : (
          <button className="ms-miniBtn" disabled style={{ opacity: 0.6, cursor: "not-allowed" }}>
            Stop
          </button>
        )}
      </div>

      <audio ref={audioRef} className="ms-audio" controls />
    </div>
  );
}
