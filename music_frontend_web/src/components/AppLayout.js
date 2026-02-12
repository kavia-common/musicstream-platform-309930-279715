import React, { useEffect, useMemo, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { apiRequest } from "../api/client";
import { useAuth } from "../state/auth";
import { PlayerBar } from "./PlayerBar";

function PlaylistNavItem({ p }) {
  return (
    <NavLink
      to={`/playlists/${p.id}`}
      className={({ isActive }) => `ms-navLink ${isActive ? "ms-navLinkActive" : ""}`}
    >
      <span style={{ fontWeight: 900 }}>♪</span>
      <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</span>
    </NavLink>
  );
}

// PUBLIC_INTERFACE
export function AppLayout() {
  /** Application shell with navigation and player. */
  const { token, me, logout } = useAuth();
  const nav = useNavigate();
  const [playlists, setPlaylists] = useState([]);
  const [plName, setPlName] = useState("");

  const isAdmin = useMemo(() => Boolean(me?.is_admin), [me]);

  async function refreshPlaylists() {
    const data = await apiRequest("/playlists", { token });
    setPlaylists(data);
  }

  useEffect(() => {
    if (token) refreshPlaylists().catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  async function createPlaylist() {
    const name = plName.trim();
    if (!name) return;
    await apiRequest("/playlists", { method: "POST", token, body: { name } });
    setPlName("");
    await refreshPlaylists();
  }

  return (
    <div className="ms-shell">
      <div className="ms-topbar">
        <div className="ms-brand">
          <span>MusicStream</span>
          <span className="ms-pill">Spotify clone</span>
        </div>

        <div className="ms-topbarRight">
          <span className="ms-pill">{me?.display_name || me?.email}</span>
          <button
            className="ms-miniBtn"
            onClick={() => {
              logout();
              nav("/login");
            }}
          >
            Logout
          </button>
        </div>
      </div>

      <div className="ms-main">
        <aside className="ms-sidebar">
          <NavLink to="/" className={({ isActive }) => `ms-navLink ${isActive ? "ms-navLinkActive" : ""}`}>
            Home
          </NavLink>
          <NavLink
            to="/search"
            className={({ isActive }) => `ms-navLink ${isActive ? "ms-navLinkActive" : ""}`}
          >
            Search
          </NavLink>

          {isAdmin ? (
            <NavLink
              to="/admin/upload"
              className={({ isActive }) => `ms-navLink ${isActive ? "ms-navLinkActive" : ""}`}
            >
              Admin Upload
            </NavLink>
          ) : null}

          <div className="ms-sectionTitle">Playlists</div>

          <div className="ms-row" style={{ marginBottom: 10 }}>
            <input
              className="ms-input"
              placeholder="New playlist..."
              value={plName}
              onChange={(e) => setPlName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") createPlaylist().catch(() => {});
              }}
            />
            <button className="ms-miniBtn ms-miniBtnPrimary" onClick={() => createPlaylist().catch(() => {})}>
              Add
            </button>
          </div>

          <div className="ms-list">
            {playlists.map((p) => (
              <PlaylistNavItem p={p} key={p.id} />
            ))}
          </div>
        </aside>

        <main className="ms-content">
          <Outlet context={{ refreshPlaylists }} />
        </main>
      </div>

      <PlayerBar />
    </div>
  );
}
