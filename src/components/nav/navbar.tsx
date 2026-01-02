import React from "react";
import { Link, useLocation } from "react-router-dom";
import { IconButton, Navbar } from "@material-tailwind/react";
import {
  Bars3Icon,
  CodeBracketIcon,
  FolderIcon,
  HomeIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import "./navbar.css";

type NavbarProps = {
  theme: "light" | "dark";
  onToggleTheme: () => void;
};

function NavList({
  onNavigate,
  showIcons = false,
}: {
  onNavigate?: () => void;
  showIcons?: boolean;
}) {
  const { pathname } = useLocation();

  const linkBase =
    "inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium no-underline transition " +
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--app-accent)]";
  const linkHover =
    "hover:bg-[color:var(--app-border)] hover:text-[color:var(--app-accent)]";
  const linkActive = "bg-[color:var(--app-border)] text-[color:var(--app-text)]";
  const linkIdle = "text-[color:var(--app-text)]";

  const isActive = (to: string) => pathname === to;

  return (
    <ul className="my-2 flex flex-col gap-2 lg:my-0 lg:flex-row lg:items-center lg:gap-2">
      <li>
        <Link
          to="/"
          onClick={onNavigate}
          className={`${linkBase} ${linkHover} ${isActive("/") ? linkActive : linkIdle}`}
        >
          {showIcons && <HomeIcon className="h-4 w-4" aria-hidden="true" />}
          Home
        </Link>
      </li>

      <li>
        <Link
          to="/#projects-section"
          onClick={onNavigate}
          className={`${linkBase} ${linkHover} ${isActive("/projects") ? linkActive : linkIdle}`}
        >
          {showIcons && <FolderIcon className="h-4 w-4" aria-hidden="true" />}
          Projects
        </Link>
      </li>
    </ul>
  );
}

export default function NavScroll({ theme, onToggleTheme }: NavbarProps) {
  const [openNav, setOpenNav] = React.useState(false);

  React.useEffect(() => {
    const handleWindowResize = () => {
      if (window.innerWidth >= 960) setOpenNav(false);
    };

    window.addEventListener("resize", handleWindowResize);
    return () => window.removeEventListener("resize", handleWindowResize);
  }, []);

  return (
    <Navbar className="mx-auto mt-2 max-w-screen-xl border-0 bg-transparent px-6 py-3 shadow-none text-[color:var(--app-text)]">
      <div className="flex items-center justify-between">
        {/* Brand */}
        <Link
          to="/"
          className="mr-4 inline-flex items-center gap-2 rounded-md py-1.5 text-lg font-semibold text-[color:var(--app-accent)] no-underline transition hover:text-[color:var(--app-text)]"
        >
          <CodeBracketIcon className="h-6 w-6" aria-hidden="true" />
          Home
        </Link>

        {/* Desktop nav */}
        <div className="navbar-desktop">
          <NavList showIcons />
        </div>

        {/* Desktop theme toggle */}
        <button
          type="button"
          onClick={onToggleTheme}
          className="navbar-theme-toggle ml-auto rounded-md border border-[color:var(--app-border)] px-3 py-1.5 text-sm font-medium text-[color:var(--app-text)] transition hover:border-[color:var(--app-accent)] hover:bg-[color:var(--app-border)] hover:text-[color:var(--app-accent)]"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? "Light" : "Dark"}
        </button>

        {/* Mobile menu button */}
        <IconButton
          variant="text"
          className="navbar-mobile-toggle ml-auto h-9 w-9 text-[color:var(--app-text)] hover:bg-[color:var(--app-border)] focus:bg-[color:var(--app-border)] active:bg-[color:var(--app-border)]"
          ripple={false}
          onClick={() => setOpenNav((v) => !v)}
        >
          {openNav ? (
            <XMarkIcon className="h-6 w-6" strokeWidth={2} />
          ) : (
            <Bars3Icon className="h-6 w-6" strokeWidth={2} />
          )}
        </IconButton>
      </div>

      {/* Mobile panel */}
      {openNav && (
        <div className="navbar-mobile-panel mt-2 rounded-xl border border-[color:var(--app-border)] bg-[color:var(--app-surface)] p-2">
          <NavList onNavigate={() => setOpenNav(false)} />
        </div>
      )}
    </Navbar>
  );
}
