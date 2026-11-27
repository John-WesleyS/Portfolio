import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiCode, FiLayers, FiZap } from "react-icons/fi";
import Hero from "../components/home/Hero";
import QuickStats from "../components/home/QuickStats";
import TechMarquee from "../components/home/TechMarquee";
import SectionHeader from "../components/common/SectionHeader";
import ProjectCard from "../components/projects/ProjectCard";
import GlassCard from "../components/common/GlassCard";
import { portfolioData } from "../data/portfolioData";

export const Home = () => {
  useEffect(() => {
    document.title = `${portfolioData.personal.name} | ${portfolioData.personal.title}`;
  }, []);

  const featuredProjects = portfolioData.projects.filter((p) => p.featured);

  const pillars = [
    {
      icon: <FiCode size={24} />,
      title: "Clean Architecture",
      desc: "Writing modular, scalable, and maintainable MERN & full-stack code that teams love to collaborate on."
    },
    {
      icon: <FiZap size={24} />,
      title: "Blazing Fast Performance",
      desc: "Optimizing bundle sizes, Core Web Vitals, dynamic caching, and asset pipelines for instant page loads."
    },
    {
      icon: <FiLayers size={24} />,
      title: "Pixel-Perfect UI/UX",
      desc: "Crafting fluid animations, intuitive micro-interactions, and accessible responsive layouts with Tailwind CSS."
    }
  ];

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* Hero Section */}
      <Hero />

      {/* Quick Statistics */}
      <QuickStats />

      {/* Infinite Tech Marquee */}
      <TechMarquee />

      {/* What I Do / Core Pillars */}
      <section className="py-6">
        <SectionHeader
          badge="Philosophy & Approach"
          title="Engineered for Performance and Delight"
          subtitle="Combining technical rigor with refined visual design to craft digital experiences that leave an impression."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <GlassCard className="h-full p-8 flex flex-col justify-between" hoverEffect>
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[var(--accent-violet)]/20 text-[var(--accent-light)] flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                    {pillar.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section className="py-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="inline-block text-xs uppercase tracking-widest font-semibold px-3 py-1 rounded-full bg-[var(--accent-violet)]/15 text-[var(--accent-light)] border border-[var(--accent-violet)]/30 mb-3">
              Selected Showcase
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
              Featured <span className="text-gradient">Projects</span>
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-purple-300 hover:text-white transition-colors group"
          >
            <span>View All Projects</span>
            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-8">
        <GlassCard className="p-8 sm:p-14 text-center relative overflow-hidden border border-purple-500/30">
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="inline-block text-xs uppercase tracking-widest font-semibold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              Open to New Projects & Contracts
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white">
              Have an ambitious idea in mind?
            </h2>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
              Whether you need a modern web app from scratch, an upgrade to your existing product, or a dedicated full-stack engineer, let's talk.
            </p>
            <div className="pt-4 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="px-8 py-3.5 bg-[var(--accent-violet)] hover:bg-[#7c3aed] text-white rounded-full font-semibold shadow-[0_0_20px_rgba(139,92,246,0.4)] transition-all hover:scale-105 active:scale-95"
              >
                Start a Conversation
              </Link>
              <Link
                to="/about"
                className="px-8 py-3.5 glass-panel text-white hover:bg-white/10 rounded-full font-semibold transition-all hover:scale-105 active:scale-95"
              >
                Learn More About Me
              </Link>
            </div>
          </div>
        </GlassCard>
      </section>
    </div>
  );
};

export default Home;
