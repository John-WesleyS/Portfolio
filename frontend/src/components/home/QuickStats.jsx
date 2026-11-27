import { motion } from "framer-motion";
import { portfolioData } from "../../data/portfolioData";
import GlassCard from "../common/GlassCard";

export const QuickStats = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 my-12">
      {portfolioData.stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
        >
          <GlassCard className="text-center p-6 border-[var(--surface-border)]" hoverEffect>
            <div className="text-3xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-violet-200 to-indigo-300 mb-2">
              {stat.value}
            </div>
            <p className="text-xs sm:text-sm font-medium text-[var(--text-secondary)] uppercase tracking-wider">
              {stat.label}
            </p>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  );
};

export default QuickStats;
