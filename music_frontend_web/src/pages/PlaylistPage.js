import React, { useEffect, useMemo, useState } from "react";
import { useParams, useOutletContext } from "react-router-dom";
import { apiRequest } from "../api/client";
import { useAuth } from "../state/auth";
import { usePlayer } from "../state/player";

// PUBLIC_INTERFACE
export function PlaylistPage() {
  /** Playlist details + ability to add/remove songs. */
  const { playlistId } = useParams();
  const { refreshPlaylists } = useOutletContext();
  const { token } = useAuth();
  const { playSong } = usePlayer();

  const [playlist, setPlaylist] = useState(null);
  const [allSongs, setAllSongs] = useState([]);
  const [addSongId, setAddSongId] = useState("");
  const [error, setError] = useState("");

  const playlistSongIds = useMemo(() => new Set((playlist?.songs || []).map((s) => s.id)), [playlist]);

  async function load() {
    const [pl, songs] = await Promise.all([
      apiRequest(`/playlists/${playlistId}`, { token }),
      apiRequest("/songs", { token }),
    ]);
    setPlaylist(pl);
    setAllSongs(songs);
  }

  useEffect(() => {
    load().catch((e) => setError(e.message || "Failed to load playlist"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playlistId, token]);

  async function addSong() {
    const idNum = parseInt(addSongId, 10);
    if (!idNum) return;
    await apiRequest(`/playlists/${playlistId}/songs`, {
      method: "POST",
      token,
      body: { song_id: idNum },
    });
    setAddSongId("");
    await load();
    await refreshPlaylists();
  }

  async function removeSong(songId) {
    await apiRequest(`/playlists/${playlistId}/songs/${songId}`, {
      method: "DELETE",
      token,
    });
    await load();
    await refreshPlaylists();
  }

  if (error) return <div className="ms-error">{error}</div>;
  if (!playlist) return <div className="ms-subtitle">Loading...</div>;

  const addOptions = allSongs.filter((s) => !playlistSongIds.has(s.id));

  return (
    <div>
      <h2 className="ms-title">{playlist.name}</h2>
      <p className="ms-subtitle">{playlist.description || "No description."}</p>

      <div className="ms-row" style={{ marginBottom: 14 }}>
        <select
          className="ms-input"
          value={addSongId}
          onChange={(e) => setAddSongId(e.target.value)}
        >
          <option value="">Add a song...</option>
          {addOptions.map((s) => (
            <option value={s.id} key={s.id}>
              {s.title} — {s.artist}
            </option>
          ))}
        </select>
        <button className="ms-miniBtn ms-miniBtnPrimary" onClick={() => addSong().catch(() => {})}>
          Add
        </button>
      </div>

      <div className="ms-list">
        {playlist.songs.map((s) => (
          <div className="ms-item" key={s.id}>
            <div className="ms-itemMain">
              <p className="ms-itemTitle">{s.title}</p>
              <p className="ms-itemMeta">{s.artist}{s.album ? ` • ${s.album}` : ""}</p>
            </div>

            <button className="ms-miniBtn" onClick={() => removeSong(s.id).catch(() => {})}>
              Remove
            </button>
            <button className="ms-miniBtn ms-miniBtnPrimary" onClick={() => playSong(s)}>
              Play
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
