export const ProjectFilter = ({ categories, activeCategory, onSelectCategory }) => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
      {categories.map((cat) => {
        const isActive = activeCategory === cat;
        return (
          <button
            key={cat}
            onClick={() => onSelectCategory(cat)}
            className={`px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
              isActive
                ? "bg-[var(--accent-violet)] text-white shadow-[0_0_15px_rgba(139,92,246,0.5)] scale-105"
                : "glass-panel text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/10"
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
};

export default ProjectFilter;
