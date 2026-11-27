import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import StarBackground from "./StarBackground";

const Layout = () => {
  return (
    <div className="relative min-h-screen flex flex-col w-full">
      <StarBackground />
      <Navbar />
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-8 relative z-10">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
