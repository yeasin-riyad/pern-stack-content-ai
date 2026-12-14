import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Sparkles,
  ArrowRight,
  Mail,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  PenTool,
  Play,
  Camera,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginUser } from "../../services/auth.service";

const DEMO_CREDENTIALS = {
  email: "mazumderyeasin98@gmail.com",
  password: "12345678",
};

const Login = ({ onLogin }) => {
  const navigate = useNavigate();

  const [values, setValues] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!values.email.trim() || !values.password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const result = await loginUser({
        email: values.email.trim().toLowerCase(),
        password: values.password,
      });

      if (onLogin && result.user) {
        onLogin(result.user);
      }

      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setError("");
    setValues(DEMO_CREDENTIALS);

    try {
      setLoading(true);

      const result = await loginUser(DEMO_CREDENTIALS);

      if (onLogin && result.user) {
        onLogin(result.user);
      }

      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Demo login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#101916] p-4 lg:h-screen lg:overflow-hidden">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-xl border border-[#29382F] bg-[#17221D] lg:h-full lg:max-h-[min(90vh,720px)] lg:grid-cols-2">
        {/* Left Side - Branding */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-[#1D3026] p-8 text-[#E8EEE9] lg:flex">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-emerald-300/10 blur-3xl" />

          {/* Logo */}
          <div className="relative z-10 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
              <Sparkles className="h-5 w-5" />
            </div>

            <span className="text-xl font-bold tracking-tight">
              ContentAI
            </span>
          </div>

          {/* Main Content */}
          <div className="relative z-10 my-4">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs">
              <Sparkles className="h-3.5 w-3.5" />
              Your AI Content Partner
            </div>

            <h1 className="max-w-lg text-3xl font-bold leading-tight tracking-tight xl:text-4xl">
              Welcome back.
              <span className="text-[#79B99A]">
                {" "}Your next great idea starts here.
              </span>
            </h1>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#B7C9BC]">
              Sign in to continue creating meaningful content.
              Your ideas, drafts, and creativity are waiting for you.
            </p>

            {/* Features */}
            <div className="mt-5 grid grid-cols-3 gap-2">
              {[
                { icon: PenTool, label: "Blog Posts" },
                { icon: Play, label: "Video Content" },
                { icon: Camera, label: "Social Posts" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-white/10 bg-white/5 p-3"
                >
                  <item.icon className="mb-2 h-4 w-4 text-[#79B99A]" />
                  <p className="text-xs font-medium text-[#D5E0D8]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-2">
              {[
                "Your content workspace, all in one place",
                "Generate content faster with AI",
                "Turn simple prompts into polished ideas",
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#79B99A]" />
                  <span className="text-xs text-white/90">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 text-xs text-[#899B8E]">
            © 2026 ContentAI. Create something amazing.
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="no-scrollbar flex items-center justify-center overflow-y-auto px-5 py-6 sm:px-8 lg:px-10">
          <div className="w-full max-w-md">
            {/* Mobile Logo */}
            <div className="mb-6 flex items-center justify-center gap-2 lg:hidden">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1D3026] text-[#79B99A]">
                <Sparkles className="h-4 w-4" />
              </div>

              <span className="text-lg font-bold text-[#E8EEE9]">
                ContentAI
              </span>
            </div>

            {/* Heading */}
            <div className="mb-5">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1D3026] text-[#79B99A]">
                <Lock className="h-5 w-5" />
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-[#E8EEE9]">
                Welcome back
              </h2>

              <p className="mt-1 text-sm leading-relaxed text-[#899B8E]">
                Enter your details to access your ContentAI account.
              </p>
            </div>

            <Card className="border-0 bg-transparent p-0 shadow-none">
              <CardContent className="p-0">
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Email */}
                  <div className="space-y-1">
                    <Label htmlFor="email" className="text-[#C7D4CA]">
                      Email address
                    </Label>

                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#718477]" />

                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        value={values.email}
                        onChange={handleChange}
                        required
                        autoComplete="email"
                        disabled={loading}
                        className="h-10 border-[#34473A] bg-[#111B15] pl-10 text-[#E8EEE9] placeholder:text-[#718477] focus-visible:ring-[#65A987]"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div className="space-y-1">
                    <Label htmlFor="password" className="text-[#C7D4CA]">
                      Password
                    </Label>

                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#718477]" />

                      <Input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        value={values.password}
                        onChange={handleChange}
                        required
                        autoComplete="current-password"
                        disabled={loading}
                        className="h-10 border-[#34473A] bg-[#111B15] pl-10 pr-10 text-[#E8EEE9] placeholder:text-[#718477] focus-visible:ring-[#65A987]"
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#718477] transition hover:text-[#E8EEE9]"
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Error Message */}
                  {error && (
                    <div
                      role="alert"
                      className="rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-400"
                    >
                      {error}
                    </div>
                  )}

                  {/* Submit */}
                  <Button
                    type="submit"
                    disabled={loading}
                    className="h-10 w-full bg-[#65A987] font-semibold text-[#101916] hover:bg-[#79B99A] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? "Signing in..." : "Sign In"}

                    {!loading && <ArrowRight className="ml-2 h-4 w-4" />}
                  </Button>
                </form>

                {/* Divider */}
                <div className="my-4 flex items-center gap-3">
                  <div className="h-px flex-1 bg-[#29382F]" />
                  <span className="text-xs text-[#718477]">or</span>
                  <div className="h-px flex-1 bg-[#29382F]" />
                </div>

                {/* Demo Login */}
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleDemoLogin}
                  disabled={loading}
                  className="h-10 w-full border-[#405347] bg-transparent font-semibold text-[#E8EEE9] hover:bg-[#1D3026] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Zap className="mr-2 h-4 w-4 text-[#79B99A]" />
                  Try Demo Account
                </Button>

                <p className="mt-2 text-center text-xs text-[#718477]">
                  Demo: mazumderyeasin98@gmail.com / 12345678
                </p>

                {/* Register Link */}
                <p className="mt-5 text-center text-sm text-[#899B8E]">
                  Don't have an account?{" "}
                  <Link
                    to="/register"
                    className="font-semibold text-[#79B99A] hover:text-[#A0D0B2]"
                  >
                    Create an account
                  </Link>
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;