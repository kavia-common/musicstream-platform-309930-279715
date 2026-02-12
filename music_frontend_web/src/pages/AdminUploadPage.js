import React, { useMemo, useState } from "react";
import { apiRequest } from "../api/client";
import { useAuth } from "../state/auth";

// PUBLIC_INTERFACE
export function AdminUploadPage() {
  /** Admin-only track upload form. */
  const { token, me } = useAuth();
  const isAdmin = useMemo(() => Boolean(me?.is_admin), [me]);

  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [album, setAlbum] = useState("");
  const [durationMs, setDurationMs] = useState(0);
  const [coverUrl, setCoverUrl] = useState("");
  const [file, setFile] = useState(null);

  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  async function submit() {
    setError("");
    setStatus("");
    if (!isAdmin) {
      setError("Admin access required.");
      return;
    }
    if (!file) {
      setError("Please choose an audio file.");
      return;
    }
    const fd = new FormData();
    fd.append("title", title);
    fd.append("artist", artist);
    fd.append("album", album);
    fd.append("duration_ms", String(durationMs || 0));
    fd.append("cover_url", coverUrl);
    fd.append("file", file);

    const res = await apiRequest("/admin/upload", { method: "POST", token, body: fd });
    setStatus(`Uploaded: ${res.title} — ${res.artist}`);
    setTitle("");
    setArtist("");
    setAlbum("");
    setDurationMs(0);
    setCoverUrl("");
    setFile(null);
  }

  return (
    <div>
      <h2 className="ms-title">Admin Upload</h2>
      <p className="ms-subtitle">Upload new tracks to the catalog.</p>

      {!isAdmin ? <div className="ms-error">Your account is not marked as admin.</div> : null}

      <div className="ms-field">
        <div className="ms-label">Title</div>
        <input className="ms-input" value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>

      <div className="ms-field">
        <div className="ms-label">Artist</div>
        <input className="ms-input" value={artist} onChange={(e) => setArtist(e.target.value)} />
      </div>

      <div className="ms-field">
        <div className="ms-label">Album</div>
        <input className="ms-input" value={album} onChange={(e) => setAlbum(e.target.value)} />
      </div>

      <div className="ms-row">
        <div className="ms-field" style={{ flex: 1 }}>
          <div className="ms-label">Duration (ms)</div>
          <input
            className="ms-input"
            type="number"
            value={durationMs}
            onChange={(e) => setDurationMs(parseInt(e.target.value || "0", 10))}
          />
        </div>
        <div className="ms-field" style={{ flex: 2 }}>
          <div className="ms-label">Cover URL</div>
          <input className="ms-input" value={coverUrl} onChange={(e) => setCoverUrl(e.target.value)} />
        </div>
      </div>

      <div className="ms-field">
        <div className="ms-label">Audio file</div>
        <input
          className="ms-input"
          type="file"
          accept="audio/*"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
        />
      </div>

      <button className="ms-btn" onClick={() => submit().catch((e) => setError(e.message || "Upload failed"))}>
        Upload
      </button>

      {status ? <div style={{ marginTop: 12 }} className="ms-subtitle">{status}</div> : null}
      {error ? <div className="ms-error">{error}</div> : null}
    </div>
  );
}
