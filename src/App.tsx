import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { VoterPanel } from "./pages/VoterPanel";
import { AdminLogin } from "./pages/AdminLogin";
import { AdminPanel } from "./pages/AdminPanel";
import { isAdminAuthed } from "./lib/auth";

export default function App() {
  const [authed, setAuthed] = useState<boolean>(() => isAdminAuthed());

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<VoterPanel />} />
        <Route
          path="/admin"
          element={
            authed ? (
              <AdminPanel onLogout={() => setAuthed(false)} />
            ) : (
              <AdminLogin onSuccess={() => setAuthed(true)} />
            )
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
