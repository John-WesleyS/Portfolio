import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiMenu, FiX, FiGithub, FiLinkedin, FiSun, FiMoon } from "react-icons/fi";
import { portfolioData } from "../../data/portfolioData";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("portfolio-theme");
      if (stored) return stored;
      return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    }
    return "dark";
  });
  const location = useLocation();

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem("portfolio-theme", theme);
    }
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen((prev) => (prev ? false : prev));
  }, [location.pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Experience", path: "/experience" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[var(--bg-dark-violet)]/80 backdrop-blur-md border-b border-[var(--surface-border)] shadow-lg shadow-purple-950/10 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="group flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[var(--accent-violet)] to-purple-400 p-[1px] shadow-[0_0_15px_rgba(139,92,246,0.5)] group-hover:shadow-[0_0_25px_rgba(139,92,246,0.8)] transition-all">
            <div className="w-full h-full bg-[var(--bg-dark-violet)] rounded-[11px] flex items-center justify-center font-bold text-[var(--text-primary)] tracking-wider text-base">
              {portfolioData.personal.name.split(" ").map(n => n[0]).join("")}
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg text-[var(--text-primary)] group-hover:text-[var(--accent-light)] transition-colors">
              {portfolioData.personal.name}
            </span>
            <span className="text-[10px] text-[var(--text-tertiary)] tracking-wider uppercase font-medium">
              Portfolio
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 glass-panel px-4 py-1.5 rounded-full border border-[var(--surface-border)]">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                  isActive
                    ? "text-[var(--text-primary)] font-semibold"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/5"
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="active-nav-pill"
                    className="absolute inset-0 bg-[var(--accent-violet)]/25 border border-[var(--accent-violet)]/50 rounded-full -z-10 shadow-[0_0_15px_rgba(139,92,246,0.4)]"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
            className="p-2.5 rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] glass-panel hover:bg-white/10 transition-colors"
          >
            {theme === "dark" ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>
          <a
            href={portfolioData.socials.find((s) => s.name === "GitHub")?.url || "https://github.com"}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2.5 rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] glass-panel hover:bg-white/10 transition-colors"
          >
            <FiGithub size={18} />
          </a>
          <a
            href={portfolioData.socials.find((s) => s.name === "LinkedIn")?.url || "https://linkedin.com"}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2.5 rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] glass-panel hover:bg-white/10 transition-colors"
          >
            <FiLinkedin size={18} />
          </a>
          <a
            href={portfolioData.personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            download="John_Wesley_Resume.pdf"
            className="px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-full glass-panel text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--surface-border)] hover:border-purple-400/40 transition-all"
          >
            Resume
          </a>
          <Link
            to="/contact"
            className="px-5 py-2 text-xs uppercase tracking-wider font-semibold rounded-full bg-[var(--accent-violet)] hover:bg-[#7c3aed] text-white shadow-[0_0_15px_rgba(139,92,246,0.35)] transition-all hover:shadow-[0_0_25px_rgba(139,92,246,0.6)]"
          >
            Hire Me
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
            className="p-2 rounded-lg glass-panel text-[var(--text-primary)] hover:bg-white/10 focus:outline-none transition-colors"
          >
            {theme === "dark" ? <FiSun size={20} /> : <FiMoon size={20} />}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            className="p-2 rounded-lg glass-panel text-[var(--text-primary)] hover:bg-white/10 focus:outline-none transition-colors"
          >
            {isOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden glass-panel mx-4 mt-3 border border-[var(--surface-border)] overflow-hidden shadow-2xl"
          >
            <div className="p-6 flex flex-col gap-3">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`px-4 py-3 rounded-xl text-base font-medium transition-all ${
                      isActive
                        ? "bg-[var(--accent-violet)] text-white font-semibold shadow-[0_0_15px_rgba(139,92,246,0.4)]"
                        : "text-gray-300 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}

              <a
                href={portfolioData.personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="John_Wesley_Resume.pdf"
                className="px-4 py-3 rounded-xl text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all"
              >
                Resume
              </a>
              <div className="pt-4 border-t border-[var(--surface-border)] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <a
                    href={portfolioData.socials.find((s) => s.name === "GitHub")?.url || "https://github.com/John-WesleyS"}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-full text-gray-300 hover:text-white glass-panel"
                  >
                    <FiGithub size={18} />
                  </a>
                  <a
                    href={portfolioData.socials.find((s) => s.name === "LinkedIn")?.url || "https://www.linkedin.com/in/john-wesley-696030351/?isSelfProfile=true"}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-full text-gray-300 hover:text-white glass-panel"
                  >
                    <FiLinkedin size={18} />
                  </a>
                </div>
                <Link
                  to="/contact"
                  className="px-5 py-2.5 text-xs uppercase tracking-wider font-semibold rounded-full bg-[var(--accent-violet)] text-white shadow-md"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
