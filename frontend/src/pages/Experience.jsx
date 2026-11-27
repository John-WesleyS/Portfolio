import { useEffect } from "react";
import { FiAward, FiBookOpen, FiStar } from "react-icons/fi";
import SectionHeader from "../components/common/SectionHeader";
import TimelineItem from "../components/experience/TimelineItem";
import GlassCard from "../components/common/GlassCard";
import { portfolioData } from "../data/portfolioData";

export const Experience = () => {
  useEffect(() => {
    document.title = `Experience | ${portfolioData.personal.name}`;
  }, []);

  return (
    <div className="space-y-16 py-6 max-w-4xl mx-auto">
      {/* Page Header */}
      <SectionHeader
        badge="Career & Background"
        title="Experience & Education"
        subtitle="A chronological journey through my professional engineering roles, education, and milestones."
      />

      {/* Work Experience Section */}
      <section className="space-y-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 rounded-lg bg-[var(--accent-violet)]/20 text-[var(--accent-light)] flex items-center justify-center">
            <FiAward size={18} />
          </div>
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">Work Experience</h2>
        </div>

        <div className="relative">
          {portfolioData.experience.map((item, index) => (
            <TimelineItem
              key={item.role + item.company}
              item={item}
              index={index}
              isLast={index === portfolioData.experience.length - 1}
            />
          ))}
        </div>
      </section>

      {/* Education & Academic Background */}
      <section className="space-y-8 pt-4">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 rounded-lg bg-[var(--accent-violet)]/20 text-[var(--accent-light)] flex items-center justify-center">
            <FiBookOpen size={18} />
          </div>
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">Education & Degrees</h2>
        </div>

        <div className="space-y-4">
          {portfolioData.education.map((edu, index) => (
            <GlassCard key={index} className="p-6 sm:p-8" hoverEffect>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <h3 className="text-xl font-bold text-[var(--text-primary)]">
                  {edu.degree}
                </h3>
                <span className="text-xs px-3 py-1 rounded-full bg-white/5 border border-[var(--surface-border)] text-[var(--text-secondary)]">
                  {edu.period}
                </span>
              </div>
              <p className="text-sm font-medium text-[var(--accent-light)] mb-3">
                {edu.institution}
              </p>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {edu.details}
              </p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Certifications, Hackathons & Achievements */}
      {(portfolioData.achievements || []).length > 0 && (
        <section className="space-y-8 pt-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-[var(--accent-violet)]/20 text-[var(--accent-light)] flex items-center justify-center">
              <FiStar size={18} />
            </div>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">Certifications, Hackathons & Achievements</h2>
          </div>

          <div className="space-y-4">
            {portfolioData.achievements.map((ach, index) => (
              <GlassCard key={index} className="p-6 sm:p-8" hoverEffect>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    {ach.title}
                  </h3>
                  <span className="text-xs px-3 py-1 rounded-full bg-white/5 border border-[var(--surface-border)] text-[var(--text-secondary)]">
                    {ach.date}
                  </span>
                </div>
                <p className="text-sm font-medium text-[var(--accent-light)] mb-2">
                  {ach.issuer}
                </p>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {ach.description}
                </p>
              </GlassCard>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Experience;
