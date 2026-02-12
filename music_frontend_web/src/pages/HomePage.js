import React, { useEffect, useState } from "react";
import { apiRequest } from "../api/client";
import { useAuth } from "../state/auth";
import { usePlayer } from "../state/player";

// PUBLIC_INTERFACE
export function HomePage() {
  /** Browse songs (recent). */
  const { token } = useAuth();
  const { playSong } = usePlayer();
  const [songs, setSongs] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest("/songs", { token })
      .then(setSongs)
      .catch((e) => setError(e.message || "Failed to load songs"));
  }, [token]);

  return (
    <div>
      <h2 className="ms-title">Browse</h2>
      <p className="ms-subtitle">Recently added tracks.</p>

      {error ? <div className="ms-error">{error}</div> : null}

      <div className="ms-list">
        {songs.map((s) => (
          <div className="ms-item" key={s.id}>
            <div className="ms-itemMain">
              <p className="ms-itemTitle">{s.title}</p>
              <p className="ms-itemMeta">{s.artist}{s.album ? ` • ${s.album}` : ""}</p>
            </div>
            <button className="ms-miniBtn ms-miniBtnPrimary" onClick={() => playSong(s)}>
              Play
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
