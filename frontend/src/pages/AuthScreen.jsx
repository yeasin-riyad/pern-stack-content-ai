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
    <div className="min-h-screen bg-[#101916] text-[#E8EEE9] flex flex-col">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-5 md:px-12 border-b border-[#29382F]">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#65A987]">
            <Sparkles className="h-5 w-5 text-[#101916]" />
          </div>
          <span className="text-xl font-bold tracking-tight">ContentAI</span>
        </Link>

        <div className="flex items-center gap-3">
          <span className="hidden text-sm text-[#899B8E] sm:block">
            Already have an account?
          </span>
          <Button
            asChild
            variant="outline"
            className="border-[#405347] bg-transparent text-[#E8EEE9] hover:bg-[#1D3026] hover:text-white"
          >
            <Link to="/login">Sign in</Link>
          </Button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex flex-1 items-center justify-center px-6 py-16 md:px-12">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-2">
          {/* Left Content */}
          <div className="max-w-xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-md border border-[#34473A] bg-[#17221D] px-3 py-2 text-sm text-[#79B99A]">
              <Zap className="h-4 w-4" />
              Your creative workflow, simplified
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Great ideas deserve
              <span className="block text-[#79B99A]">better content.</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-[#899B8E] md:text-lg">
              Stop staring at a blank page. Turn your ideas into compelling
              blogs, YouTube descriptions, and social media captions with
              ContentAI.
            </p>

            <div className="mt-9 space-y-4">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#233C2E]">
                    <Check className="h-3.5 w-3.5 text-[#79B99A]" />
                  </div>
                  <span className="text-sm text-[#C1CEC5]">{feature}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Button
                asChild
                className="h-12 rounded-lg bg-[#65A987] px-7 font-semibold text-[#101916] hover:bg-[#79B99A]"
              >
                <Link to="/register">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                className="h-12 rounded-lg border-[#405347] bg-transparent px-7 text-[#E8EEE9] hover:bg-[#1D3026] hover:text-white"
              >
                <Link to="/login">I have an account</Link>
              </Button>
            </div>
          </div>

          {/* Right Content - Feature Preview */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="rounded-xl border border-[#34473A] bg-[#17221D] p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#34473A] pb-5">
                <div>
                  <p className="text-sm font-semibold">
                    Create something amazing
                  </p>
                  <p className="mt-1 text-xs text-[#899B8E]">
                    Your AI content workspace
                  </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#233C2E]">
                  <Sparkles className="h-5 w-5 text-[#79B99A]" />
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <div className="rounded-lg border border-[#34473A] bg-[#111B15] p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#233C2E]">
                      <PenTool className="h-5 w-5 text-[#79B99A]" />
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

                <div className="rounded-lg border border-[#34473A] bg-[#111B15] p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#233C2E]">
                      <FaYoutube className="h-5 w-5" />{" "}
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

                <div className="rounded-lg border border-[#34473A] bg-[#111B15] p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#233C2E]">
<FaInstagram className="h-5 w-5" />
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

              <div className="mt-6 rounded-lg bg-[#233C2E] p-4">
                <div className="flex items-center gap-2 text-sm font-medium text-[#A0D0B2]">
                  <Sparkles className="h-4 w-4" />
                  Made for creators
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#B5C8BA]">
                  Spend less time writing and more time creating. Your next
                  great idea starts here.
                </p>
              </div>
            </div>

            <p className="mt-5 text-center text-xs text-[#718477]">
              One workspace. Endless possibilities.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#29382F] px-6 py-5 text-center text-xs text-[#718477]">
        © {new Date().getFullYear()} ContentAI. Built for creative minds.
      </footer>
    </div>
  );
};

export default AuthScreen;
