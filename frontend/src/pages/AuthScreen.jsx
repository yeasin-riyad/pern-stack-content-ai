import { Link } from "react-router-dom";
import {
  Sparkles,
  ArrowRight,
  PenTool,
  Check,
  Zap,
} from "lucide-react";

import { FaYoutube, FaInstagram } from "react-icons/fa";

import { Button } from "@/components/ui/button";

const AuthScreen = () => {
  const features = [
    "AI-powered blog generation",
    "Engaging YouTube descriptions",
    "Creative social media captions",
  ];

  return (
    <div className="flex min-h-screen flex-col overflow-hidden bg-[#101916] text-[#E8EEE9] lg:h-screen">
      {/* Navbar */}
      <nav className="flex shrink-0 items-center justify-between border-b border-[#29382F] px-6 py-3 md:px-10">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#65A987]">
            <Sparkles className="h-4 w-4 text-[#101916]" />
          </div>
          <span className="text-lg font-bold tracking-tight">ContentAI</span>
        </Link>

        <div className="flex items-center gap-3">
          <span className="hidden text-sm text-[#899B8E] sm:block">
            Already have an account?
          </span>
          <Button
            asChild
            variant="outline"
            className="h-9 border-[#405347] bg-transparent text-[#E8EEE9] hover:bg-[#1D3026] hover:text-white"
          >
            <Link to="/login">Sign in</Link>
          </Button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex flex-1 items-center justify-center px-6 py-6 md:px-10">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left Content */}
          <div className="max-w-xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-md border border-[#34473A] bg-[#17221D] px-3 py-1.5 text-xs text-[#79B99A]">
              <Zap className="h-3.5 w-3.5" />
              Your creative workflow, simplified
            </div>

            <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Great ideas deserve
              <span className="block text-[#79B99A]">better content.</span>
            </h1>

            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#899B8E] md:text-base">
              Stop staring at a blank page. Turn your ideas into compelling
              blogs, YouTube descriptions, and social media captions with
              ContentAI.
            </p>

            <div className="mt-5 space-y-2.5">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#233C2E]">
                    <Check className="h-3 w-3 text-[#79B99A]" />
                  </div>
                  <span className="text-sm text-[#C1CEC5]">{feature}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                asChild
                className="h-10 rounded-lg bg-[#65A987] px-6 font-semibold text-[#101916] hover:bg-[#79B99A]"
              >
                <Link to="/register">
                  Get Started
                  <ArrowRight className=" h-4 w-4 mx-auto" />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                className="h-10 rounded-lg border-[#405347] bg-transparent px-6 text-[#E8EEE9] hover:bg-[#1D3026] hover:text-white"
              >
                <Link to="/login">I have an account</Link>
              </Button>
            </div>
          </div>

          {/* Right Content - Feature Preview */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="rounded-xl border border-[#34473A] bg-[#17221D] p-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#34473A] pb-4">
                <div>
                  <p className="text-sm font-semibold">
                    Create something amazing
                  </p>
                  <p className="mt-0.5 text-xs text-[#899B8E]">
                    Your AI content workspace
                  </p>
                </div>

                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#233C2E]">
                  <Sparkles className="h-4 w-4 text-[#79B99A]" />
                </div>
              </div>

              <div className="mt-4 space-y-2.5">
                <div className="rounded-lg border border-[#34473A] bg-[#111B15] p-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#233C2E]">
                      <PenTool className="h-4 w-4 text-[#79B99A]" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">Blog Generator</p>
                      <p className="text-xs text-[#899B8E]">
                        Turn topics into articles
                      </p>
                    </div>
                    <ArrowRight className="ml-auto h-4 w-4 text-[#718477]" />
                  </div>
                </div>

                <div className="rounded-lg border border-[#34473A] bg-[#111B15] p-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#233C2E]">
                      <FaYoutube className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">
                        YouTube Description
                      </p>
                      <p className="text-xs text-[#899B8E]">
                        Make your videos stand out
                      </p>
                    </div>
                    <ArrowRight className="ml-auto h-4 w-4 text-[#718477]" />
                  </div>
                </div>

                <div className="rounded-lg border border-[#34473A] bg-[#111B15] p-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#233C2E]">
                      <FaInstagram className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">Social Captions</p>
                      <p className="text-xs text-[#899B8E]">
                        Create captions that connect
                      </p>
                    </div>
                    <ArrowRight className="ml-auto h-4 w-4 text-[#718477]" />
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-lg bg-[#233C2E] p-3">
                <div className="flex items-center gap-2 text-xs font-medium text-[#A0D0B2]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Made for creators
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#B5C8BA]">
                  Spend less time writing and more time creating. Your next
                  great idea starts here.
                </p>
              </div>
            </div>

            <p className="mt-3 text-center text-xs text-[#718477]">
              One workspace. Endless possibilities.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="shrink-0 border-t border-[#29382F] px-6 py-3 text-center text-xs text-[#718477]">
        © {new Date().getFullYear()} ContentAI. Built for creative minds.
      </footer>
    </div>
  );
};

export default AuthScreen;