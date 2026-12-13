
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Sparkles,
  LogOut,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { logoutUser } from "../../services/auth.service";


const Navbar = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    try {
      setLoading(true);

      await logoutUser();

      if (onLogout) {
        onLogout();
      }

      navigate("/", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const userName = user?.name || "User";
  const userEmail = user?.email || "";

  const initials = userName
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-[#29382F] bg-[#101916]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link to="/dashboard" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1D3026] text-[#79B99A]">
            <Sparkles className="h-5 w-5" />
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-tight text-[#E8EEE9]">
              ContentAI
            </h1>
            <p className="hidden text-[10px] font-medium uppercase tracking-[0.2em] text-[#718477] sm:block">
              AI Content Studio
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        {/* <div className="hidden items-center gap-2 md:flex">
          <Link
            to="/dashboard"
            className="flex items-center gap-2 rounded-lg bg-[#1D3026] px-4 py-2 text-sm font-medium text-[#79B99A]"
          >
            <LayoutDashboard className="h-4 w-4" />
            Dashboard
          </Link>
        </div> */}

        {/* User Profile */}
        <div className="relative hidden md:block">
          <button
            type="button"
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="flex items-center gap-3 rounded-xl border border-[#29382F] bg-[#17221D] px-3 py-2 transition hover:border-[#34473A]"
          >
            {/* Avatar */}
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1D3026] text-sm font-semibold text-[#79B99A]">
              {initials}
            </div>

            {/* User Info */}
            <div className="text-left">
              <p className="max-w-[140px] truncate text-sm font-semibold text-[#E8EEE9]">
                {userName}
              </p>
              <p className="max-w-[140px] truncate text-xs text-[#899B8E]">
                {userEmail}
              </p>
            </div>

            <ChevronDown
              className={`h-4 w-4 text-[#718477] transition-transform ${
                dropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Dropdown */}
          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-60 overflow-hidden rounded-xl border border-[#29382F] bg-[#17221D] shadow-xl">
              <div className="border-b border-[#29382F] px-4 py-3">
                <p className="text-sm font-semibold text-[#E8EEE9]">
                  {userName}
                </p>
                <p className="truncate text-xs text-[#899B8E]">
                  {userEmail}
                </p>
              </div>

              <div className="p-2">
                <button
                  type="button"
                  disabled={loading}
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-400 transition hover:bg-red-500/10 disabled:opacity-50"
                >
                  <LogOut className="h-4 w-4" />
                  {loading ? "Signing out..." : "Logout"}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#29382F] text-[#E8EEE9] md:hidden"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-[#29382F] bg-[#17221D] px-4 py-4 md:hidden">
          <div className="mb-4 flex items-center gap-3 rounded-xl border border-[#29382F] bg-[#111B15] p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1D3026] text-sm font-semibold text-[#79B99A]">
              {initials}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#E8EEE9]">
                {userName}
              </p>
              <p className="truncate text-xs text-[#899B8E]">
                {userEmail}
              </p>
            </div>
          </div>

          {/* <Link
            to="/dashboard"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 rounded-lg bg-[#1D3026] px-4 py-3 text-sm font-medium text-[#79B99A]"
          >
            <LayoutDashboard className="h-4 w-4" />
            Dashboard
          </Link> */}

          <button
            type="button"
            disabled={loading}
            onClick={handleLogout}
            className="mt-2 flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/10 disabled:opacity-50"
          >
            <LogOut className="h-4 w-4" />
            {loading ? "Signing out..." : "Logout"}
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
