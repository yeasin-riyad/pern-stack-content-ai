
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
} from "lucide-react";


import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { registerUser } from "../../services/auth.service";

const Register = ({ onRegister }) => {
  const navigate = useNavigate();

  // Form values
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // UI states
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  // Handle registration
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

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#101916] p-4 md:p-8">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-xl border border-[#29382F] bg-[#17221D] lg:grid-cols-2">

        {/* Left Side - Branding */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-[#1D3026] p-12 text-[#E8EEE9] lg:flex">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-emerald-300/10 blur-3xl" />

          {/* Logo */}
          <div className="relative z-10 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
              <Sparkles className="h-6 w-6" />
            </div>

            <span className="text-2xl font-bold tracking-tight">
              ContentAI
            </span>
          </div>

          {/* Main Content */}
          <div className="relative z-10 my-12">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm">
              <WandSparkles className="h-4 w-4" />
              Your AI Content Partner
            </div>

            <h1 className="max-w-lg text-5xl font-bold leading-tight tracking-tight">
              Turn your ideas into
              <span className="text-[#79B99A]"> amazing content.</span>
            </h1>

            <p className="mt-6 max-w-md text-lg leading-relaxed text-[#B7C9BC]">
              Create engaging blogs, YouTube descriptions, and social media
              captions in seconds with the power of AI.
            </p>

            <div className="mt-10 space-y-5">
              {[
                "Generate high-quality blog posts",
                "Create engaging YouTube descriptions",
                "Write captivating social media captions",
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#79B99A]" />

                  <span className="text-sm font-medium text-white/90">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 text-sm text-[#899B8E]">
            © 2026 ContentAI. Create something amazing.
          </div>
        </div>

        {/* Right Side - Register Form */}
        <div className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-12">
          <div className="w-full max-w-md">

            {/* Mobile Logo */}
            <div className="mb-10 flex items-center justify-center gap-2 lg:hidden">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1D3026] text-[#79B99A]">
                <Sparkles className="h-5 w-5" />
              </div>

              <span className="text-xl font-bold text-[#E8EEE9]">
                ContentAI
              </span>
            </div>

            {/* Heading */}
            <div className="mb-8">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#1D3026] text-[#79B99A]">
                <Sparkles className="h-6 w-6" />
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-[#E8EEE9]">
                Create your account
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-[#899B8E]">
                Start creating amazing content with AI. It only takes a minute.
              </p>
            </div>

            <Card className="border-0 bg-transparent p-0 shadow-none">
              <CardContent className="p-0">
                <form onSubmit={handleSubmit} className="space-y-5">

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
                        className="h-12 border-[#34473A] bg-[#111B15] pl-10 text-[#E8EEE9] placeholder:text-[#718477] focus-visible:ring-[#65A987]"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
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
                        className="h-12 border-[#34473A] bg-[#111B15] pl-10 text-[#E8EEE9] placeholder:text-[#718477] focus-visible:ring-[#65A987]"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div className="space-y-2">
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
                        className="h-12 border-[#34473A] bg-[#111B15] pl-10 pr-10 text-[#E8EEE9] placeholder:text-[#718477] focus-visible:ring-[#65A987]"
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
                      Must be at least 6 characters.
                    </p>
                  </div>

                  {/* Confirm Password */}
                  <div className="space-y-2">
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
                        className="h-12 border-[#34473A] bg-[#111B15] pl-10 pr-10 text-[#E8EEE9] placeholder:text-[#718477] focus-visible:ring-[#65A987]"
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
                      className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400"
                    >
                      {error}
                    </div>
                  )}

                  {/* Submit */}
                  <Button
                    type="submit"
                    disabled={loading}
                    className="h-12 w-full bg-[#65A987] font-semibold text-[#101916] hover:bg-[#79B99A] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? "Creating account..." : "Create Account"}

                    {!loading && <ArrowRight className="ml-2 h-4 w-4" />}
                  </Button>
                </form>

                {/* Login Link */}
                <p className="mt-8 text-center text-sm text-[#899B8E]">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="font-semibold text-[#79B99A] hover:text-[#A0D0B2]"
                  >
                    Sign in
                  </Link>
                </p>

                {/* Terms */}
                <p className="mt-6 text-center text-xs leading-relaxed text-[#718477]">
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
