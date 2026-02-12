import React, { useEffect, useState } from "react";
import { apiRequest } from "../api/client";
import { useAuth } from "../state/auth";
import { usePlayer } from "../state/player";

// PUBLIC_INTERFACE
export function SearchPage() {
  /** Search songs by title/artist/album. */
  const { token } = useAuth();
  const { playSong } = usePlayer();
  const [q, setQ] = useState("");
  const [songs, setSongs] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const t = setTimeout(() => {
      apiRequest(`/songs?q=${encodeURIComponent(q)}`, { token })
        .then((data) => {
          setSongs(data);
          setError("");
        })
        .catch((e) => setError(e.message || "Search failed"));
    }, 250);
    return () => clearTimeout(t);
  }, [q, token]);

  return (
    <div>
      <h2 className="ms-title">Search</h2>
      <p className="ms-subtitle">Find songs by title, artist, or album.</p>

      <div className="ms-row" style={{ marginBottom: 14 }}>
        <input
          className="ms-input"
          placeholder="Search..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <span className="ms-pill">{songs.length} results</span>
      </div>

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
