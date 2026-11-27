import { motion } from "framer-motion";

export const SectionHeader = ({ badge, title, subtitle, centered = true }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`mb-12 ${centered ? "text-center" : "text-left"}`}
    >
      {badge && (
        <span className="inline-block text-xs uppercase tracking-widest font-semibold px-3 py-1 rounded-full bg-[var(--accent-violet)]/15 text-[var(--accent-light)] border border-[var(--accent-violet)]/30 mb-3">
          {badge}
        </span>
      )}
      <h2 className="text-3xl md:text-5xl font-extrabold text-[var(--text-primary)] tracking-tight mb-4">
        {typeof title === "string" ? (
          <span className="text-gradient">{title}</span>
        ) : (
          title
        )}
      </h2>
      {subtitle && (
        <p className="text-[var(--text-secondary)] text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeader;
