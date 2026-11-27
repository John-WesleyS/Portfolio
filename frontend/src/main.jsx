import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <StrictMode>
      <App />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "rgba(24, 20, 48, 0.9)",
            color: "#f8fafc",
            border: "1px solid rgba(139, 92, 246, 0.4)",
            backdropFilter: "blur(12px)"
          },
          success: {
            iconTheme: {
              primary: "#22c55e",
              secondary: "#f8fafc"
            }
          },
          error: {
            iconTheme: {
              primary: "#ef4444",
              secondary: "#f8fafc"
            }
          }
        }}
      />
    </StrictMode>
  </BrowserRouter>,
);
