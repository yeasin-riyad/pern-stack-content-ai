import { useEffect, useState } from "react";
import { Route, Routes, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import GenerateContent from "./pages/GenerateContent";
import { getCurrentUser } from "../services/auth.service";


const App = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const result = await getCurrentUser();
        setUser(result.user);
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#101916]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#34473A] border-t-[#65A987]" />
      </div>
    );
  }

  return (
    <Routes>
      {/* Home */}
      <Route
        path="/"
        element={user ? <Navigate to="/dashboard" replace /> : <Home />}
      />

      {/* Login */}
      <Route
        path="/login"
        element={
          user ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Login onLogin={setUser} />
          )
        }
      />

      {/* Register */}
      <Route
        path="/register"
        element={
          user ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Register onRegister={setUser} />
          )
        }
      />

      {/* Dashboard */}
      <Route
        path="/dashboard"
        element={
          user ? (
            <Dashboard
              user={user}
              onLogout={() => setUser(null)}
            />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      {/* Generate Content */}
      <Route
        path="/generate"
        element={
          user ? (
            <GenerateContent user={user} />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      {/* Not Found */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
