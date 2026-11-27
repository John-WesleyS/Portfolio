import { motion } from "framer-motion";

export const TechMarquee = () => {
  const technologies = [
    "React", "Node.js", "Express", "MongoDB", "Tailwind CSS",
    "Bootstrap", "JavaScript", "Python", "Java", "C",
    "SQL", "Docker", "Git & GitHub", "Postman", "VS Code", "HTML5 & CSS3"
  ];

  return (
    <div className="py-12 my-8 border-y border-[var(--surface-border)]/50 relative overflow-hidden bg-black/5">
      <div className="text-center mb-6">
        <span className="text-xs uppercase tracking-widest text-[var(--accent-light)]/80 font-semibold">
          Powering Modern Applications With
        </span>
      </div>

      <div className="flex w-full overflow-hidden select-none [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 25,
            ease: "linear"
          }}
          className="flex flex-nowrap gap-4 items-center whitespace-nowrap"
        >
          {[...technologies, ...technologies].map((tech, index) => (
            <div
              key={index}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass-panel text-sm font-medium text-[var(--text-secondary)] border border-[var(--surface-border)] shadow-sm hover:border-[var(--accent-light)] hover:text-[var(--text-primary)] transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-[var(--accent-violet)] shadow-[0_0_8px_rgba(139,92,246,0.8)]" />
              <span>{tech}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default TechMarquee;
