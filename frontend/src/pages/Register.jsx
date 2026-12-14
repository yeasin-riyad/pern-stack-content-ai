import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Sparkles,
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  ArrowRight,
  CheckCircle2,
  WandSparkles,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { registerUser, loginUser } from "../../services/auth.service";

const DEMO_CREDENTIALS = {
  email: "mazumderyeasin98@gmail.com",
  password: "12345678",
};

const Register = ({ onRegister }) => {
  const navigate = useNavigate();

  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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

    const { name, email, password, confirmPassword } = values;

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const result = await registerUser({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
      });

      if (onRegister && result.user) {
        onRegister(result.user);
      }

      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setError("");

    try {
      setLoading(true);

      const result = await loginUser(DEMO_CREDENTIALS);

      if (onRegister && result.user) {
        onRegister(result.user);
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
      <div className="grid w-full max-w-6xl overflow-auto no-scrollbar rounded-xl border border-[#29382F] bg-[#17221D] lg:h-full lg:max-h-[min(92vh,760px)] lg:grid-cols-2">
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
              <WandSparkles className="h-3.5 w-3.5" />
              Your AI Content Partner
            </div>

            <h1 className="max-w-lg text-3xl font-bold leading-tight tracking-tight xl:text-4xl">
              Turn your ideas into
              <span className="text-[#79B99A]"> amazing content.</span>
            </h1>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#B7C9BC]">
              Create engaging blogs, YouTube descriptions, and social media
              captions in seconds with the power of AI.
            </p>

            <div className="mt-5 space-y-2.5">
              {[
                "Generate high-quality blog posts",
                "Create engaging YouTube descriptions",
                "Write captivating social media captions",
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#79B99A]" />

                  <span className="text-xs font-medium text-white/90">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 text-xs text-[#899B8E]">
            © 2026 ContentAI. Create something amazing.
          </div>
        </div>

        {/* Right Side - Register Form */}
        <div className="no-scrollbar flex items-center justify-center overflow-y-auto px-5 py-6 sm:px-8 lg:px-10">
          <div className="w-full max-w-md">
            {/* Mobile Logo */}
            <div className="mb-5 flex items-center justify-center gap-2 lg:hidden">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1D3026] text-[#79B99A]">
                <Sparkles className="h-4 w-4" />
              </div>

              <span className="text-lg font-bold text-[#E8EEE9]">
                ContentAI
              </span>
            </div>

            {/* Heading */}
            <div className="mb-4">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1D3026] text-[#79B99A]">
                <Sparkles className="h-5 w-5" />
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-[#E8EEE9]">
                Create your account
              </h2>

              <p className="mt-1 text-sm leading-relaxed text-[#899B8E]">
                Start creating amazing content with AI. It only takes a minute.
              </p>
            </div>

            <Card className="border-0 bg-transparent p-2 shadow-none">
              <CardContent className="p-0">
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-[#C7D4CA]">
                      Full name
                    </Label>

                    <div className="relative">
                      <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#718477]" />

                      <Input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="John Doe"
                        value={values.name}
                        onChange={handleChange}
                        required
                        autoComplete="name"
                        disabled={loading}
                        className="h-10 border-[#34473A] bg-[#111B15] pl-10 text-[#E8EEE9] placeholder:text-[#718477] focus-visible:ring-[#65A987]"
                      />
                    </div>
                  </div>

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
                        placeholder="Create a password"
                        value={values.password}
                        onChange={handleChange}
                        required
                        minLength={8}
                        autoComplete="new-password"
                        disabled={loading}
                        className="h-10 border-[#34473A] bg-[#111B15] pl-10 pr-10 text-[#E8EEE9] placeholder:text-[#718477] focus-visible:ring-[#65A987]"
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#718477] hover:text-[#E8EEE9]"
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

                    <p className="text-xs text-[#718477]">
                      Must be at least 8 characters.
                    </p>
                  </div>

                  {/* Confirm Password */}
                  <div className="space-y-1">
                    <Label
                      htmlFor="confirmPassword"
                      className="text-[#C7D4CA]"
                    >
                      Confirm password
                    </Label>

                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#718477]" />

                      <Input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Confirm your password"
                        value={values.confirmPassword}
                        onChange={handleChange}
                        required
                        autoComplete="new-password"
                        disabled={loading}
                        className="h-10 border-[#34473A] bg-[#111B15] pl-10 pr-10 text-[#E8EEE9] placeholder:text-[#718477] focus-visible:ring-[#65A987]"
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword((prev) => !prev)
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#718477] hover:text-[#E8EEE9]"
                        aria-label={
                          showConfirmPassword
                            ? "Hide password"
                            : "Show password"
                        }
                      >
                        {showConfirmPassword ? (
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
                    {loading ? "Creating account..." : "Create Account"}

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

                {/* Login Link */}
                <p className="mt-4 text-center text-sm text-[#899B8E]">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="font-semibold text-[#79B99A] hover:text-[#A0D0B2]"
                  >
                    Sign in
                  </Link>
                </p>

                {/* Terms */}
                <p className="mt-3 text-center text-xs leading-relaxed text-[#718477]">
                  By creating an account, you agree to our{" "}
                  <Link
                    to="/terms"
                    className="text-[#899B8E] hover:text-[#E8EEE9]"
                  >
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link
                    to="/privacy"
                    className="text-[#899B8E] hover:text-[#E8EEE9]"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;