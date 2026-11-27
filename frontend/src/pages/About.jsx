import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown, FiChevronUp, FiDownload, FiCheck, FiMapPin, FiMail } from "react-icons/fi";
import SectionHeader from "../components/common/SectionHeader";
import GlassCard from "../components/common/GlassCard";
import SkillCategory from "../components/skills/SkillCategory";
import { portfolioData } from "../data/portfolioData";

export const About = () => {
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    document.title = `About | ${portfolioData.personal.name}`;
  }, []);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="space-y-16 sm:space-y-24 py-6">
      {/* Page Header */}
      <SectionHeader
        badge="About Me"
        title="Engineering Solutions, Designing Experiences"
        subtitle="Discover my background, what drives my work, and the technologies I use every day to solve problems."
      />

      {/* Profile & Biography Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Avatar & Quick Info Card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5"
        >
          <GlassCard className="p-8 text-center relative overflow-hidden" hoverEffect={false}>
            <div className="relative w-40 h-40 mx-auto mb-6">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[var(--accent-violet)] via-purple-400 to-indigo-500 blur-md opacity-75 animate-pulse" />
              <img
                src={portfolioData.personal.avatar}
                alt={portfolioData.personal.name}
                className="relative w-full h-full rounded-full object-cover border-2 border-[var(--accent-violet)]"
              />
            </div>

            <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-1">
              {portfolioData.personal.name}
            </h3>
            <p className="text-[var(--accent-light)] text-sm font-medium mb-4">
              {portfolioData.personal.title}
            </p>

            <div className="flex flex-col gap-2.5 text-xs text-[var(--text-secondary)] py-4 border-y border-[var(--surface-border)] mb-6">
              <div className="flex items-center justify-center gap-2">
                <FiMapPin className="text-[var(--accent-light)]" />
                <span>{portfolioData.personal.location}</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <FiMail className="text-[var(--accent-light)]" />
                <span>{portfolioData.personal.email}</span>
              </div>
            </div>

            <a
              href={portfolioData.personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="John_Wesley_Resume.pdf"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[var(--accent-violet)] hover:bg-[#7c3aed] text-white text-sm font-semibold transition-all shadow-md hover:shadow-purple-500/30"
            >
              <FiDownload />
              <span>Download Resume</span>
            </a>
          </GlassCard>
        </motion.div>

        {/* Right Column: Narrative Biography */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 space-y-6"
        >
          <GlassCard className="p-8 sm:p-10 space-y-6" hoverEffect={false}>
            <h3 className="text-2xl font-bold text-[var(--text-primary)]">
              Hello! I'm {portfolioData.personal.name}.
            </h3>

            {portfolioData.personal.bio.map((paragraph, index) => (
              <p key={index} className="text-[var(--text-secondary)] text-base leading-relaxed">
                {paragraph}
              </p>
            ))}

            <div className="pt-4 border-t border-[var(--surface-border)]">
              <h4 className="text-xs uppercase tracking-wider text-[var(--accent-light)] font-semibold mb-4">
                What Sets My Work Apart
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[var(--text-secondary)]">
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs">
                    <FiCheck />
                  </span>
                  <span>Full-Stack MERN Architecture</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs">
                    <FiCheck />
                  </span>
                  <span>200+ DSA Problems Solved</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs">
                    <FiCheck />
                  </span>
                  <span>Multimodal AI & RAG Systems</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs">
                    <FiCheck />
                  </span>
                  <span>Responsive UI with Tailwind & Bootstrap</span>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* Skills & Technologies Matrix */}
      <section className="py-6">
        <SectionHeader
          badge="Technical Proficiency"
          title="Skills & Tooling"
          subtitle="A comprehensive overview of the libraries, frameworks, languages, and cloud services I build with."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portfolioData.skillCategories.map((category, index) => (
            <SkillCategory key={category.category} categoryData={category} index={index} />
          ))}
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-6 max-w-4xl mx-auto">
        <SectionHeader
          badge="Inquiries & FAQ"
          title="Frequently Asked Questions"
          subtitle="Answers to common questions regarding engagements, availability, and process."
        />

        <div className="space-y-4">
          {portfolioData.faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <GlassCard
                key={index}
                className="p-0 overflow-hidden transition-all duration-300"
                hoverEffect={false}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left text-[var(--text-primary)] font-semibold hover:bg-white/5 transition-colors focus:outline-none"
                >
                  <span className="text-base sm:text-lg">{faq.question}</span>
                  <span className="text-[var(--accent-light)] ml-4">
                    {isOpen ? <FiChevronUp size={20} /> : <FiChevronDown size={20} />}
                  </span>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-6 pb-6 text-[var(--text-secondary)] text-sm leading-relaxed border-t border-[var(--surface-border)] pt-4"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </GlassCard>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default About;
