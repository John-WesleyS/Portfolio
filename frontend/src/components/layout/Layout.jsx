import { Outlet } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "./Navbar";
import Footer from "./Footer";
import StarBackground from "../StarBackground";

export const Layout = () => {
  return (
    <div className="relative min-h-screen flex flex-col w-full selection:bg-purple-500 selection:text-white text-[var(--text-primary)] transition-colors duration-300">
      {/* Background Starfield */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <StarBackground />
      </div>

      {/* Decorative ambient gradient orbs */}
      <div className="fixed top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-purple-600/10 blur-[140px] pointer-events-none -z-10" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-600/10 blur-[140px] pointer-events-none -z-10" />

      {/* Navigation */}
      <Navbar />

      {/* Main Page Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10 relative z-10">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />

      {/* Global Notifications */}
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#181432",
            color: "#ffffff",
            border: "1px solid rgba(139, 92, 246, 0.3)",
            borderRadius: "0.75rem",
            padding: "12px 16px",
            fontSize: "14px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
          },
          success: {
            iconTheme: {
              primary: "#8b5cf6",
              secondary: "#ffffff",
            },
          },
        }}
      />
    </div>
  );
};

export default Layout;
