import React from "react";
import "./App.css";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "./state/auth";
import { PlayerProvider } from "./state/player";
import { AppLayout } from "./components/AppLayout";
import { LoginPage } from "./pages/LoginPage";
import { SignupPage } from "./pages/SignupPage";
import { HomePage } from "./pages/HomePage";
import { SearchPage } from "./pages/SearchPage";
import { PlaylistPage } from "./pages/PlaylistPage";
import { AdminUploadPage } from "./pages/AdminUploadPage";

function RequireAuth({ children }) {
  const { token } = useAuth();
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

// PUBLIC_INTERFACE
function App() {
  /** Root application component with providers and routes. */
  return (
    <BrowserRouter>
      <AuthProvider>
        <PlayerProvider>
          <Routes>
            <Route
              path="/login"
              element={
                <div className="ms-pageCenter">
                  <LoginPage />
                </div>
              }
            />
            <Route
              path="/signup"
              element={
                <div className="ms-pageCenter">
                  <SignupPage />
                </div>
              }
            />

            <Route
              path="/"
              element={
                <RequireAuth>
                  <AppLayout />
                </RequireAuth>
              }
            >
              <Route index element={<HomePage />} />
              <Route path="search" element={<SearchPage />} />
              <Route path="playlists/:playlistId" element={<PlaylistPage />} />
              <Route path="admin/upload" element={<AdminUploadPage />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </PlayerProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
