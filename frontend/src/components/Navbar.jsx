import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../services/AuthContext";
import ThemeToggle from "./ThemeToggle";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const linkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition ${
      isActive
        ? "bg-brand-600 text-white"
        : "text-slate-700 hover:bg-white/70 dark:text-slate-200 dark:hover:bg-white/10"
    }`;

  return (
    <header className="sticky top-0 z-20 border-b border-white/50 bg-white/70 backdrop-blur dark:border-white/10 dark:bg-slate-950/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <NavLink to="/dashboard" className="font-display text-2xl font-bold text-ink dark:text-white">
            MadGram
          </NavLink>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Welcome back, {user?.name?.split(" ")[0] || "Creator"}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <NavLink to="/dashboard" className={linkClass}>
            Feed
          </NavLink>
          <NavLink to="/people" className={linkClass}>
            People
          </NavLink>
          <NavLink to="/profile" className={linkClass}>
            Profile
          </NavLink>
          <ThemeToggle />
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 dark:bg-brand-500"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
