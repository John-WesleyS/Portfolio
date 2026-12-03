import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiGrid, FiMail, FiFolder, FiSettings, FiTrash2, FiCheck } from "react-icons/fi";
import GlassCard from "../components/common/GlassCard";
import { portfolioData } from "../data/portfolioData";
import toast from "react-hot-toast";

export const Admin = () => {
  useEffect(() => {
    document.title = "Admin Dashboard | Portfolio Control";
  }, []);

  const [activeTab, setActiveTab] = useState("dashboard");
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "Sarah Jenkins",
      email: "sarah@techcorp.io",
      subject: "Senior React Engineer Position",
      date: "Today, 10:45 AM",
      read: false,
      text: "Hi John, we reviewed your CodeSphere and MultiModal RAG projects on GitHub and were very impressed with the architecture. Would you be open to a quick call regarding a full-stack role?"
    },
    {
      id: 2,
      sender: "Marcus Vance",
      email: "marcus@vancestudios.co",
      subject: "Full-Stack Design System Contract",
      date: "Yesterday, 4:12 PM",
      read: true,
      text: "Hey! We are looking for an engineer to architect a reusable component library with Tailwind CSS and Next.js. Timeline is ~6 weeks. Let us know your rates!"
    },
    {
      id: 3,
      sender: "Elena Rostova",
      email: "elena@crypto-ventures.com",
      subject: "DeFi Dashboard Consultation",
      date: "Sep 23, 2026",
      read: true,
      text: "Loved Cosmic Pulse Analytics! We would love to hire you to build an internal dashboard for our liquidity pools."
    }
  ]);

  const [projectsList, setProjectsList] = useState(portfolioData.projects);

  const toggleFeatured = (id) => {
    // Update the selected project immutably so React refreshes the manager and metrics.
    setProjectsList((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const updated = { ...p, featured: !p.featured };
          toast.success(`"${p.title}" ${updated.featured ? "marked as featured" : "removed from featured"}`);
          return updated;
        }
        return p;
      })
    );
  };

  const markAsRead = (id) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, read: true } : m))
    );
    toast.success("Message marked as read");
  };

  const deleteMessage = (id) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
    toast.success("Message removed");
  };

  return (
    <div className="min-h-[80vh] flex flex-col md:flex-row gap-6 py-6">
      {/* Sidebar Navigation */}
      <aside className="md:w-64 glass-panel p-5 flex flex-col justify-between shrink-0">
        <div>
          <div className="flex items-center gap-3 mb-8 pb-4 border-b border-[var(--surface-border)]">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[var(--accent-violet)] to-purple-400 flex items-center justify-center text-white font-bold text-lg">
              {portfolioData.personal.name.split(" ").map(n => n[0]).join("")}
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm">{portfolioData.personal.name}</h3>
              <p className="text-[11px] text-[var(--accent-light)]">Portfolio Admin</p>
            </div>
          </div>

          <nav className="space-y-1.5">
            {[
              { id: "dashboard", label: "Dashboard", icon: <FiGrid /> },
              { id: "messages", label: `Messages (${messages.filter(m => !m.read).length})`, icon: <FiMail /> },
              { id: "projects", label: "Projects Manager", icon: <FiFolder /> },
              { id: "settings", label: "Profile & Settings", icon: <FiSettings /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-[var(--accent-violet)] text-white shadow-[0_0_15px_rgba(139,92,246,0.4)]"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <span className="text-base">{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="pt-6 border-t border-[var(--surface-border)]">
          <div className="p-3 rounded-xl bg-black/20 text-xs text-gray-400 space-y-1">
            <span className="text-white font-medium block">Live Mode</span>
            <span>Version 2.0 • React 19</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 space-y-6">
        {activeTab === "dashboard" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-white">System Overview</h2>
              <span className="text-xs text-purple-300 bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">
                All systems normal
              </span>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { title: "Monthly Visitors", value: "8,420", change: "+24% this month" },
                { title: "Unread Inquiries", value: messages.filter(m => !m.read).length.toString(), change: "Action required" },
                { title: "Published Projects", value: projectsList.length.toString(), change: `${projectsList.filter(p => p.featured).length} featured` },
              ].map((stat, i) => (
                <GlassCard key={i} className="p-5" hoverEffect>
                  <span className="text-xs text-gray-400 font-medium">{stat.title}</span>
                  <div className="text-3xl font-extrabold text-white my-2">{stat.value}</div>
                  <span className="text-xs text-[var(--accent-light)]">{stat.change}</span>
                </GlassCard>
              ))}
            </div>

            {/* Recent Messages Preview */}
            <GlassCard className="p-6" hoverEffect={false}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold text-white">Recent Inquiries</h3>
                <button
                  onClick={() => setActiveTab("messages")}
                  className="text-xs text-[var(--accent-light)] hover:text-white"
                >
                  View All →
                </button>
              </div>

              <div className="divide-y divide-[var(--surface-border)]">
                {messages.slice(0, 2).map((msg) => (
                  <div key={msg.id} className="py-3 flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white">{msg.sender}</span>
                        {!msg.read && (
                          <span className="w-2 h-2 rounded-full bg-purple-400" />
                        )}
                      </div>
                      <p className="text-xs text-purple-200/80 font-medium">{msg.subject}</p>
                      <p className="text-xs text-gray-400 line-clamp-1 mt-0.5">{msg.text}</p>
                    </div>
                    <span className="text-[11px] text-gray-400 whitespace-nowrap">{msg.date}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        )}

        {activeTab === "messages" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <h2 className="text-2xl font-bold text-white mb-4">Inbox Messages</h2>
            {messages.length === 0 ? (
              <GlassCard className="p-8 text-center text-gray-400">
                No messages in your inbox.
              </GlassCard>
            ) : (
              messages.map((msg) => (
                <GlassCard
                  key={msg.id}
                  className={`p-6 transition-all ${
                    !msg.read ? "border-purple-400/50 bg-purple-950/20" : ""
                  }`}
                  hoverEffect={false}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-base font-bold text-white">{msg.sender}</span>
                        <span className="text-xs text-gray-400">({msg.email})</span>
                        {!msg.read && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-purple-500 text-white">
                            NEW
                          </span>
                        )}
                      </div>
                      <h4 className="text-sm font-semibold text-[var(--accent-light)] mt-0.5">
                        {msg.subject}
                      </h4>
                    </div>
                    <span className="text-xs text-gray-400">{msg.date}</span>
                  </div>

                  <p className="text-sm text-gray-300 leading-relaxed mb-4 p-3 rounded-lg bg-black/20">
                    {msg.text}
                  </p>

                  <div className="flex items-center gap-3">
                    {!msg.read && (
                      <button
                        onClick={() => markAsRead(msg.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 transition-colors"
                      >
                        <FiCheck size={13} /> Mark Read
                      </button>
                    )}
                    <a
                      href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.subject)}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--accent-violet)] text-white hover:bg-purple-600 transition-colors"
                    >
                      <FiMail size={13} /> Reply
                    </a>
                    <button
                      onClick={() => deleteMessage(msg.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-red-500/20 text-red-300 hover:bg-red-500/30 transition-colors ml-auto"
                    >
                      <FiTrash2 size={13} /> Delete
                    </button>
                  </div>
                </GlassCard>
              ))
            )}
          </motion.div>
        )}

        {activeTab === "projects" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <h2 className="text-2xl font-bold text-white mb-4">Projects Catalog</h2>
            <div className="space-y-3">
              {projectsList.map((project) => (
                <GlassCard key={project.id} className="p-4 flex items-center justify-between gap-4" hoverEffect={false}>
                  <div className="flex items-center gap-4">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-white">{project.title}</h4>
                      <p className="text-xs text-gray-400">{project.category} • {project.tags.slice(0, 3).join(", ")}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => toggleFeatured(project.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        project.featured
                          ? "bg-purple-500/20 text-purple-300 border border-purple-500/40"
                          : "bg-white/5 text-gray-400 hover:text-white"
                      }`}
                    >
                      {project.featured ? "★ Featured" : "☆ Standard"}
                    </button>
                  </div>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === "settings" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Profile & Contact Settings</h2>
            <GlassCard className="p-6 space-y-4" hoverEffect={false}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-gray-400 font-semibold block mb-1">Display Name</label>
                  <input
                    type="text"
                    defaultValue={portfolioData.personal.name}
                    className="w-full bg-black/30 border border-[var(--surface-border)] rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-400 font-semibold block mb-1">Contact Email</label>
                  <input
                    type="email"
                    defaultValue={portfolioData.personal.email}
                    className="w-full bg-black/30 border border-[var(--surface-border)] rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs text-gray-400 font-semibold block mb-1">Tagline</label>
                  <input
                    type="text"
                    defaultValue={portfolioData.personal.tagline}
                    className="w-full bg-black/30 border border-[var(--surface-border)] rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
                  />
                </div>
              </div>
              <button
                onClick={() => toast.success("Settings saved successfully!")}
                className="px-5 py-2 rounded-lg bg-[var(--accent-violet)] text-white text-xs font-semibold"
              >
                Save Changes
              </button>
            </GlassCard>
          </motion.div>
        )}
      </main>
    </div>
  );
};

export default Admin;
