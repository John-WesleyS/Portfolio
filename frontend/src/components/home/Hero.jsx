import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiDownload, FiMail, FiGithub, FiLinkedin, FiCode } from "react-icons/fi";
import { portfolioData } from "../../data/portfolioData";
import Badge from "../common/Badge";

export const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = portfolioData.personal.roles;

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <section className="relative min-h-[85vh] flex flex-col justify-center items-center text-center pt-8 pb-16">
      {/* Availability Badge */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-6"
      >
        <Badge variant="success" className="px-4 py-1.5 shadow-[0_0_20px_rgba(16,185,129,0.15)]">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>{portfolioData.personal.availability}</span>
        </Badge>
      </motion.div>

      {/* Main Title */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="max-w-4xl mx-auto"
      >
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-4 text-[var(--text-primary)]">
          Hi, I'm <span className="text-gradient">{portfolioData.personal.name}</span>
        </h1>

        {/* Dynamic Animated Role */}
        <div className="h-12 sm:h-16 flex items-center justify-center mb-6 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={roleIndex}
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -24, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="text-xl sm:text-3xl font-semibold text-[var(--accent-light)]"
            >
              {roles[roleIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        <p className="text-base sm:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed mb-10">
          {portfolioData.personal.tagline}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 px-8 py-3.5 bg-[var(--accent-violet)] hover:bg-[#7c3aed] text-white rounded-full font-semibold transition-all shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:shadow-[0_0_35px_rgba(139,92,246,0.7)] hover:scale-105 active:scale-95"
          >
            <span>View Featured Work</span>
            <FiArrowRight className="group-hover:translate-x-1.5 transition-transform" />
          </Link>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 glass-panel hover:bg-white/10 text-[var(--text-primary)] rounded-full font-semibold border border-[var(--surface-border)] hover:border-purple-400/40 transition-all hover:scale-105 active:scale-95"
          >
            <FiMail />
            <span>Contact Me</span>
          </Link>

          <a
            href={portfolioData.personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            download="John_Wesley_Resume.pdf"
            className="inline-flex items-center gap-2 px-6 py-3.5 glass-panel text-[var(--text-secondary)] hover:text-[var(--text-primary)] rounded-full text-sm font-medium border border-[var(--surface-border)] hover:border-purple-400/30 transition-all active:scale-95"
          >
            <FiDownload />
            <span>Resume</span>
          </a>
        </div>

        {/* Social Link Quick Badges */}
        <div className="flex items-center justify-center gap-6 text-[var(--text-tertiary)]">
          <span className="text-xs uppercase tracking-widest font-semibold text-[var(--text-tertiary)]">
            Connect
          </span>
          <div className="h-4 w-[1px] bg-white/20" />
          <div className="flex items-center gap-3">
            <a
              href={portfolioData.socials.find((s) => s.name === "GitHub")?.url || "https://github.com/John-WesleyS"}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full hover:text-[var(--text-primary)] hover:bg-white/10 transition-colors"
              title="GitHub"
            >
              <FiGithub size={20} />
            </a>
            <a
              href={portfolioData.socials.find((s) => s.name === "LinkedIn")?.url || "https://www.linkedin.com/in/john-wesley-696030351/?isSelfProfile=true"}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full hover:text-[var(--text-primary)] hover:bg-white/10 transition-colors"
              title="LinkedIn"
            >
              <FiLinkedin size={20} />
            </a>
            <a
              href={portfolioData.socials.find((s) => s.name === "LeetCode")?.url || "https://leetcode.com/u/e0oSsPkMfr/"}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full hover:text-[var(--text-primary)] hover:bg-white/10 transition-colors"
              title="LeetCode"
            >
              <FiCode size={20} />
            </a>
            <a
              href={portfolioData.socials.find((s) => s.name === "GeeksforGeeks")?.url || "https://www.geeksforgeeks.org/profile/johnwesleyry6w"}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full hover:text-[var(--text-primary)] hover:bg-white/10 transition-colors"
              title="GeeksforGeeks"
            >
              <FiCode size={20} />
            </a>
            <a
              href={`mailto:${portfolioData.personal.email}`}
              className="p-2 rounded-full hover:text-[var(--text-primary)] hover:bg-white/10 transition-colors"
              title="Email"
            >
              <FiMail size={20} />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
