import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiCheckCircle } from "react-icons/fi";
import Badge from "../common/Badge";

export const ProjectCard = ({ project, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="glass-panel group overflow-hidden flex flex-col h-full border border-[var(--surface-border)] hover:border-[var(--accent-light)]/40 transition-all duration-300 hover:shadow-[0_15px_35px_rgba(139,92,246,0.2)]"
    >
      {/* Project Image Preview */}
      <div className="relative h-48 w-full overflow-hidden bg-black/40 border-b border-[var(--surface-border)]">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-dark-violet)] via-transparent to-transparent opacity-90" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <Badge variant="primary" className="text-[11px] backdrop-blur-md bg-[#0f0c20]/80">
            {project.category}
          </Badge>
          {project.featured && (
            <Badge variant="gradient" className="text-[10px] uppercase font-bold tracking-wider backdrop-blur-md">
              Featured
            </Badge>
          )}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-[var(--text-primary)] mb-1 group-hover:text-[var(--accent-light)] transition-colors">
          {project.title}
        </h3>
        <p className="text-xs text-[var(--accent-light)]/80 mb-3 font-medium">
          {project.subtitle}
        </p>

        <p className="text-sm text-[var(--text-secondary)] mb-5 leading-relaxed line-clamp-3">
          {project.description}
        </p>

        {/* Key Highlights */}
        {project.highlights && project.highlights.length > 0 && (
          <div className="space-y-1.5 mb-5 pt-3 border-t border-white/5">
            {project.highlights.slice(0, 2).map((highlight, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-[var(--text-tertiary)]">
                <FiCheckCircle className="text-[var(--accent-light)] mt-0.5 shrink-0" size={13} />
                <span>{highlight}</span>
              </div>
            ))}
          </div>
        )}

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-1.5 mb-6 mt-auto">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-white/5 text-purple-200 border border-[var(--surface-border)]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Links */}
        <div className="flex items-center justify-between pt-4 border-t border-[var(--surface-border)] mt-auto">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            <FiGithub size={15} />
            <span>Source Code</span>
          </a>

          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full bg-[var(--accent-violet)] hover:bg-[#7c3aed] text-white shadow-[0_0_12px_rgba(139,92,246,0.3)] transition-all"
          >
            <span>Live Demo</span>
            <FiExternalLink size={13} />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
