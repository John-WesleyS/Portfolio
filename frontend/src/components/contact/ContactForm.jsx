import { useState } from "react";
import { motion } from "framer-motion";
import { FiSend, FiLoader, FiCheckCircle } from "react-icons/fi";
import toast from "react-hot-toast";

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    // Keep every input in one state object while updating only the edited field.
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Validate before starting the async submission flow to avoid false success states.
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }
    if (!emailRegex.test(formData.email.trim())) {
      toast.error("Please enter a valid email address.");
      return;
    }
    if (formData.name.trim().length < 2) {
      toast.error("Please enter a valid name.");
      return;
    }
    if (formData.message.trim().length < 10) {
      toast.error("Message must be at least 10 characters long.");
      return;
    }

    setLoading(true);

    // Simulate async submission (ready for EmailJS, Formspree or custom backend API)
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      toast.success("Thank you! Your message has been sent successfully.");
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
    }, 1200);
  };

  return (
    <div className="glass-panel p-6 sm:p-8 border border-[var(--surface-border)]">
      {submitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-10 space-y-4"
        >
          <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-3xl shadow-[0_0_20px_rgba(16,185,129,0.3)]">
            <FiCheckCircle />
          </div>
          <h3 className="text-2xl font-bold text-[var(--text-primary)]">Message Delivered!</h3>
          <p className="text-[var(--text-secondary)] max-w-sm mx-auto text-sm">
            Thank you for reaching out. I typically respond within 24 hours.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-4 px-6 py-2 rounded-full glass-panel text-sm text-[var(--accent-light)] hover:text-[var(--text-primary)] transition-colors"
          >
            Send Another Message
          </button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-[var(--text-secondary)] font-semibold">
                Your Name <span className="text-purple-400">*</span>
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Jane Doe"
                className="w-full bg-black/10 border border-[var(--surface-border)] rounded-xl px-4 py-3 text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-violet)] focus:ring-1 focus:ring-[var(--accent-violet)] transition-all text-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-[var(--text-secondary)] font-semibold">
                Your Email <span className="text-purple-400">*</span>
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="jane@example.com"
                className="w-full bg-black/10 border border-[var(--surface-border)] rounded-xl px-4 py-3 text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-violet)] focus:ring-1 focus:ring-[var(--accent-violet)] transition-all text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider text-[var(--text-secondary)] font-semibold">
              Subject
            </label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Project Inquiry / Job Opportunity"
              className="w-full bg-black/10 border border-[var(--surface-border)] rounded-xl px-4 py-3 text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-violet)] focus:ring-1 focus:ring-[var(--accent-violet)] transition-all text-sm"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider text-[var(--text-secondary)] font-semibold">
              Message <span className="text-purple-400">*</span>
            </label>
            <textarea
              name="message"
              required
              rows={5}
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell me about your project, goals, and timeline..."
              className="w-full bg-black/10 border border-[var(--surface-border)] rounded-xl px-4 py-3 text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-violet)] focus:ring-1 focus:ring-[var(--accent-violet)] transition-all text-sm resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-6 rounded-xl bg-[var(--accent-violet)] hover:bg-[#7c3aed] text-white font-semibold text-sm shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:shadow-[0_0_30px_rgba(139,92,246,0.6)] flex items-center justify-center gap-2 transition-all disabled:opacity-50 cursor-pointer"
          >
            {loading ? (
              <>
                <FiLoader className="animate-spin" size={16} />
                <span>Sending Message...</span>
              </>
            ) : (
              <>
                <span>Send Message</span>
                <FiSend size={15} />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
};

export default ContactForm;
