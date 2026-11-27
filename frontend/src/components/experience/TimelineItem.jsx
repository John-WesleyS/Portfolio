import { motion } from "framer-motion";
import { FiBriefcase, FiMapPin, FiCalendar } from "react-icons/fi";
import GlassCard from "../common/GlassCard";

export const TimelineItem = ({ item, isLast = false, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-8 sm:pl-10 pb-10 group"
    >
      {/* Vertical connection line */}
      {!isLast && (
        <div className="absolute left-[15px] sm:left-[19px] top-4 bottom-0 w-[2px] bg-gradient-to-b from-[var(--accent-violet)] via-purple-500/30 to-transparent group-hover:from-purple-400 transition-colors" />
      )}

      {/* Node icon pill */}
      <div className="absolute left-0 top-1 w-8 sm:w-10 h-8 sm:h-10 rounded-full bg-[var(--bg-dark-violet)] border border-[var(--accent-violet)] flex items-center justify-center text-[var(--accent-light)] shadow-[0_0_15px_rgba(139,92,246,0.4)] group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.8)] transition-all">
        <FiBriefcase size={16} />
      </div>

      {/* Experience Details Card */}
      <GlassCard className="p-6" hoverEffect>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div>
            <h3 className="text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-light)] transition-colors">
              {item.role}
            </h3>
            <span className="text-[var(--accent-light)] font-medium text-sm">
              {item.company}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-tertiary)]">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-[var(--surface-border)] text-[var(--text-secondary)]">
              <FiCalendar size={12} className="text-[var(--accent-light)]" />
              {item.period}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[var(--text-tertiary)]">
              <FiMapPin size={12} />
              {item.location}
            </span>
          </div>
        </div>

        <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
          {item.description}
        </p>

        {item.skills && (
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--surface-border)]">
            {item.skills.map((skill) => (
              <span
                key={skill}
                className="text-xs px-2.5 py-0.5 rounded-md bg-[var(--accent-violet)]/10 text-purple-200 border border-[var(--accent-violet)]/20"
              >
                {skill}
              </span>
            ))}
          </div>
        )}
      </GlassCard>
    </motion.div>
  );
};

export default TimelineItem;
