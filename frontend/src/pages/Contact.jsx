import { useEffect } from "react";
import { FiMail, FiMapPin, FiPhone, FiGithub, FiLinkedin, FiCode } from "react-icons/fi";
import SectionHeader from "../components/common/SectionHeader";
import GlassCard from "../components/common/GlassCard";
import ContactForm from "../components/contact/ContactForm";
import { portfolioData } from "../data/portfolioData";

export const Contact = () => {
  useEffect(() => {
    document.title = `Contact | ${portfolioData.personal.name}`;
  }, []);

  return (
    <div className="space-y-12 py-6 max-w-6xl mx-auto">
      {/* Page Header */}
      <SectionHeader
        badge="Get In Touch"
        title="Let's Build Something Great"
        subtitle="Have a question, a project collaboration in mind, or just want to connect? Send me a message below."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Contact Channels & Socials */}
        <div className="lg:col-span-5 space-y-6">
          <GlassCard className="p-8 space-y-6" hoverEffect={false}>
            <div>
              <span className="inline-block text-xs uppercase tracking-wider text-purple-300 font-semibold mb-2">
                Direct Contact
              </span>
              <h3 className="text-2xl font-bold text-white mb-2">
                Reach Out Directly
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                I'm always open to discussing new engineering opportunities, design system projects, or speaking engagements.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <a
                href={`mailto:${portfolioData.personal.email}`}
                className="flex items-center gap-4 p-4 rounded-xl bg-black/10 border border-[var(--surface-border)] hover:border-purple-400/40 hover:bg-white/5 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-[var(--accent-violet)]/20 text-[var(--accent-light)] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <FiMail size={18} />
                </div>
                <div>
                  <span className="text-xs text-[var(--text-tertiary)] uppercase tracking-wider block">Email Me</span>
                  <span className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-light)] transition-colors">
                    {portfolioData.personal.email}
                  </span>
                </div>
              </a>

              {portfolioData.personal.phone && (
                <a
                  href={`tel:${portfolioData.personal.phone}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-black/10 border border-[var(--surface-border)] hover:border-purple-400/40 hover:bg-white/5 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FiPhone size={18} />
                  </div>
                  <div>
                    <span className="text-xs text-[var(--text-tertiary)] uppercase tracking-wider block">Phone / WhatsApp</span>
                    <span className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-light)] transition-colors">
                      +91 {portfolioData.personal.phone}
                    </span>
                  </div>
                </a>
              )}

              <div className="flex items-center gap-4 p-4 rounded-xl bg-black/10 border border-[var(--surface-border)]">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <FiMapPin size={18} />
                </div>
                <div>
                  <span className="text-xs text-[var(--text-tertiary)] uppercase tracking-wider block">Current Location</span>
                  <span className="text-sm font-semibold text-[var(--text-primary)]">
                    {portfolioData.personal.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Social Grid */}
            <div className="pt-4 border-t border-[var(--surface-border)]">
              <span className="text-xs uppercase tracking-wider text-gray-400 font-semibold block mb-3">
                Social Profiles
              </span>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={portfolioData.socials.find((s) => s.name === "GitHub")?.url || "https://github.com/John-WesleyS"}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl glass-panel text-xs text-gray-300 hover:text-white hover:border-[var(--accent-violet)] transition-colors"
                >
                  <FiGithub />
                  <span>GitHub</span>
                </a>
                <a
                  href={portfolioData.socials.find((s) => s.name === "LinkedIn")?.url || "https://www.linkedin.com/in/john-wesley-696030351/?isSelfProfile=true"}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl glass-panel text-xs text-gray-300 hover:text-white hover:border-[var(--accent-violet)] transition-colors"
                >
                  <FiLinkedin />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={portfolioData.socials.find((s) => s.name === "LeetCode")?.url || "https://leetcode.com/u/e0oSsPkMfr/"}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl glass-panel text-xs text-gray-300 hover:text-white hover:border-[var(--accent-violet)] transition-colors"
                >
                  <FiCode />
                  <span>LeetCode</span>
                </a>
                <a
                  href={portfolioData.socials.find((s) => s.name === "GeeksforGeeks")?.url || "https://www.geeksforgeeks.org/profile/johnwesleyry6w"}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl glass-panel text-xs text-gray-300 hover:text-white hover:border-[var(--accent-violet)] transition-colors"
                >
                  <FiCode />
                  <span>GeeksforGeeks</span>
                </a>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
};

export default Contact;
