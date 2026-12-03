import { useState, useEffect } from "react";
import { FiSearch, FiCode } from "react-icons/fi";
import SectionHeader from "../components/common/SectionHeader";
import ProjectCard from "../components/projects/ProjectCard";
import ProjectFilter from "../components/projects/ProjectFilter";
import { portfolioData } from "../data/portfolioData";

export const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    document.title = `Projects | ${portfolioData.personal.name}`;
  }, []);

  const categories = ["All", "Full Stack", "Frontend", "Backend"];

  // Apply category and text filters together so each control narrows the same result set.
  const filteredProjects = portfolioData.projects.filter((project) => {
    const matchesCategory =
      activeCategory === "All" || project.category === activeCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-12 py-6">
      {/* Page Header */}
      <SectionHeader
        badge="Portfolio Showcase"
        title="Featured Projects & Applications"
        subtitle="A collection of full-stack systems, frontend interfaces, and open-source packages I've designed and engineered."
      />

      {/* Filter and Search Controls */}
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="relative">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects by name, technology, or keywords..."
            className="w-full pl-12 pr-4 py-3 rounded-full bg-black/10 border border-[var(--surface-border)] text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-violet)] text-sm transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
            >
              Clear
            </button>
          )}
        </div>

        <ProjectFilter
          categories={categories}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      ) : (
          <div className="glass-panel p-12 text-center max-w-md mx-auto space-y-4">
          <div className="w-12 h-12 mx-auto rounded-full bg-purple-500/20 text-[var(--accent-light)] flex items-center justify-center text-xl">
            <FiCode />
          </div>
          <h3 className="text-xl font-bold text-[var(--text-primary)]">No projects found</h3>
          <p className="text-sm text-[var(--text-secondary)]">
            No projects matched your search criteria "{searchQuery}". Try selecting another category or clear the search.
          </p>
          <button
            onClick={() => {
              setActiveCategory("All");
              setSearchQuery("");
            }}
            className="px-5 py-2 text-xs font-semibold rounded-full bg-[var(--accent-violet)] text-white"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Projects;
