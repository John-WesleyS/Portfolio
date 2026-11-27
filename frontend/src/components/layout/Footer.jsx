import { Link } from "react-router-dom";
import { FiArrowUp, FiGithub, FiLinkedin, FiCode, FiMail, FiHeart } from "react-icons/fi";
import { portfolioData } from "../../data/portfolioData";

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-[var(--surface-border)] bg-[var(--bg-dark-violet)]/90 backdrop-blur-md relative z-10 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2">
              <span className="text-xl font-bold text-gradient">
                {portfolioData.personal.name}
              </span>
            </Link>
            <p className="text-[var(--text-tertiary)] text-sm max-w-sm leading-relaxed">
              {portfolioData.personal.tagline}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={portfolioData.socials.find(s => s.name === "GitHub")?.url || "https://github.com"}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-violet)] transition-colors"
                aria-label="GitHub"
              >
                <FiGithub size={16} />
              </a>
              <a
                href={portfolioData.socials.find(s => s.name === "LinkedIn")?.url || "https://linkedin.com"}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-violet)] transition-colors"
                aria-label="LinkedIn"
              >
                <FiLinkedin size={16} />
              </a>
              <a
                href={portfolioData.socials.find(s => s.name === "LeetCode")?.url || "https://leetcode.com/u/e0oSsPkMfr/"}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-violet)] transition-colors"
                aria-label="LeetCode"
              >
                <FiCode size={16} />
              </a>
              <a
                href={portfolioData.socials.find(s => s.name === "GeeksforGeeks")?.url || "https://www.geeksforgeeks.org/profile/johnwesleyry6w"}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-violet)] transition-colors"
                aria-label="GeeksforGeeks"
              >
                <FiCode size={16} />
              </a>
              <a
                href={`mailto:${portfolioData.personal.email}`}
                className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-violet)] transition-colors"
                aria-label="Email"
              >
                <FiMail size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-[var(--text-primary)] tracking-wider uppercase">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <Link to="/" className="hover:text-[var(--accent-light)] transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[var(--accent-light)] transition-colors">About Me</Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-[var(--accent-light)] transition-colors">Projects</Link>
              </li>
              <li>
                <Link to="/experience" className="hover:text-[var(--accent-light)] transition-colors">Experience</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[var(--accent-light)] transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Quick Contact & Status */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-[var(--text-primary)] tracking-wider uppercase">
              Status
            </h4>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs text-[var(--text-secondary)] font-medium">
                {portfolioData.personal.availability}
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)]">
              {portfolioData.personal.location}
            </p>
            <div className="pt-2">
              <Link
                to="/admin"
                className="text-xs text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] transition-colors"
              >
                Admin Dashboard
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar with Back-to-top */}
        <div className="pt-8 border-t border-[var(--surface-border)]/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--text-secondary)] flex items-center gap-1">
            © {new Date().getFullYear()} {portfolioData.personal.name}. Crafted with <FiHeart className="text-red-400 inline" /> using React & Tailwind.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] glass-panel px-3 py-1.5 rounded-full transition-all hover:border-[var(--accent-violet)]"
          >
            <span>Back to top</span>
            <FiArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
