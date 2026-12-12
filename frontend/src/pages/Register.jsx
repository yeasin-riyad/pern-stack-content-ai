import { useState } from "react";
import { Link } from "react-router-dom";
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

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Connect your registration API here
  };

  return (
    <div className="min-h-screen bg-[#101916] flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 overflow-hidden rounded-xl border border-[#29382F] bg-[#17221D]">
        {/* Left Side - Branding */}
        <div className="relative hidden lg:flex flex-col justify-between bg-[#1D3026] p-12 text-[#E8EEE9]">
          {/* Background Effects */}
          <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl" />

          {/* Logo */}
          <div className="relative z-10 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
              <Sparkles className="h-6 w-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight">ContentAI</span>
          </div>

          {/* Main Content */}
          <div className="relative z-10 my-12">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur">
              <WandSparkles className="h-4 w-4" />
              Your AI Content Partner
            </div>

            <h1 className="max-w-lg text-5xl font-bold leading-tight tracking-tight">
              Turn your ideas into
              <span className="text-blue-200"> amazing content.</span>
            </h1>

            <p className="mt-6 max-w-md text-lg leading-relaxed text-blue-100/80">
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
                  <CheckCircle2 className="h-5 w-5 text-blue-200" />
                  <span className="text-sm font-medium text-white/90">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 text-sm text-blue-100/60">
            © 2026 ContentAI. Create something amazing.
          </div>
        </div>

        {/* Right Side - Register Form */}
        <div className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-12">
          <div className="w-full max-w-md">
            {/* Mobile Logo */}
            <div className="mb-10 flex items-center justify-center gap-2 lg:hidden">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-600">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">ContentAI</span>
            </div>

            {/* Heading */}
            <div className="mb-8">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-400">
                <Sparkles className="h-6 w-6" />
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-white">
                Create your account
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Start creating amazing content with AI. It only takes a minute.
              </p>
            </div>

            <Card className="border-0 bg-transparent p-0 shadow-none">
              <CardContent className="p-0">
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-slate-300">
                      Full name
                    </Label>

                    <div className="relative">
                      <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

                      <Input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="John Doe"
                        required
                        autoComplete="name"
                        className="h-12 border-[#34473A] bg-[#111B15] text-[#E8EEE9] placeholder:text-[#718477] focus-visible:ring-[#65A987]"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-slate-300">
                      Email address
                    </Label>

                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        required
                        autoComplete="email"
                        className="h-12 border-white/10 bg-[#141B2D] pl-10 text-white placeholder:text-slate-500 focus-visible:ring-violet-500"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-slate-300">
                      Password
                    </Label>

                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

                      <Input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a password"
                        required
                        minLength={8}
                        autoComplete="new-password"
                        className="h-12 border-[#34473A] bg-[#111B15] text-[#E8EEE9] placeholder:text-[#718477] focus-visible:ring-[#65A987]"
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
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
                    <p className="text-xs text-slate-500">
                      Must be at least 8 characters.
                    </p>
                  </div>

                  {/* Confirm Password */}
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword" className="text-slate-300">
                      Confirm password
                    </Label>

                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

                      <Input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Confirm your password"
                        required
                        autoComplete="new-password"
                        className="h-12 border-[#34473A] bg-[#111B15] text-[#E8EEE9] placeholder:text-[#718477] focus-visible:ring-[#65A987]"
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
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

                  {/* Submit */}
                  <Button
                    type="submit"
                    className="h-12 border-[#34473A] bg-[#111B15] text-[#E8EEE9] placeholder:text-[#718477] focus-visible:ring-[#65A987]"
                  >
                    Create Account
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </form>

                {/* Divider */}
                <div className="relative my-7">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-white/10" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-[#0C1120] px-3 text-slate-500">
                      Or continue with
                    </span>
                  </div>
                </div>

                {/* Google Signup */}

                {/* Login Link */}
                <p className="mt-8 text-center text-sm text-slate-400">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="font-semibold text-[#79B99A] hover:text-[#A0D0B2]"
                  >
                    Sign in
                  </Link>
                </p>

                <p className="mt-6 text-center text-xs leading-relaxed text-slate-600">
                  By creating an account, you agree to our{" "}
                  <a href="/terms" className="text-slate-400 hover:text-white">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a
                    href="/privacy"
                    className="text-slate-400 hover:text-white"
                  >
                    Privacy Policy
                  </a>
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
