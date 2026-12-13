
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

import AuthScreen from "./AuthScreen";
import { getCurrentUser } from "../../services/auth.service";

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await getCurrentUser();
        setAuthenticated(true);
      } catch (error) {
        setAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#101916]">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-[#34473A] border-t-[#65A987]" />
          <p className="mt-4 text-sm text-[#899B8E]">
            Checking authentication...
          </p>
        </div>
      </div>
    );
  }

  if (authenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <AuthScreen />;
};

export default Home;
