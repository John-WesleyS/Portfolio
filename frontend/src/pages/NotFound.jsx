import { Link } from "react-router-dom";
import { FiHome, FiAlertCircle, FiArrowLeft } from "react-icons/fi";
import GlassCard from "../components/common/GlassCard";

export const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-12">
      <GlassCard className="p-10 text-center max-w-md mx-auto space-y-6" hoverEffect={false}>
        <div className="w-16 h-16 mx-auto rounded-full bg-purple-500/20 text-purple-300 flex items-center justify-center text-3xl">
          <FiAlertCircle />
        </div>
        <div className="space-y-2">
          <h1 className="text-5xl font-black text-white">404</h1>
          <h2 className="text-xl font-bold text-gray-200">Page Not Found</h2>
          <p className="text-sm text-gray-400">
            The page you are looking for doesn't exist or has been moved. Please check the URL or try again.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[var(--accent-violet)] hover:bg-[#7c3aed] text-white text-sm font-semibold transition-all shadow-md"
          >
            <FiHome />
            <span>Return Home</span>
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full glass-panel text-white text-sm font-semibold border border-[var(--surface-border)] hover:bg-white/5 transition-all"
          >
            <FiArrowLeft />
            <span>Go Back</span>
          </button>
        </div>
      </GlassCard>
    </div>
  );
};

export default NotFound;
