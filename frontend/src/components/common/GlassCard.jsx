import { motion } from "framer-motion";

export const GlassCard = ({ children, className = "", hoverEffect = true, onClick, ...props }) => {
  return (
    <motion.div
      whileHover={hoverEffect ? { y: -5, transition: { duration: 0.2 } } : {}}
      onClick={onClick}
      className={`glass-panel p-6 transition-all duration-300 ${
        hoverEffect ? "hover:border-[var(--accent-light)]/40 hover:shadow-[0_10px_30px_rgba(139,92,246,0.15)]" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;
