import { motion } from "framer-motion";
import { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const Help = () => {
  const faqs = [
    { q: "How can I hire you for a project?", a: "You can reach out to me via the Contact page. Provide a brief description of your project and we can schedule a call." },
    { q: "What technologies do you specialize in?", a: "I primarily work with React, Next.js, Vue, Tailwind CSS, and Node.js. For animations, I use Framer Motion and GSAP." },
    { q: "Do you design the UI before building it?", a: "Yes, I usually create wireframes and high-fidelity mockups in Figma before writing any code." },
    { q: "Do you offer maintenance services?", a: "Yes, I offer ongoing support and maintenance for projects I have built, subject to an hourly rate or retainer agreement." }
  ];

  const [open, setOpen] = useState(null);

  return (
    <div className="py-12 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-4 text-center"><span className="text-gradient">Help & FAQ</span></h1>
      <p className="text-center text-gray-400 mb-12">Common questions tailored to my services.</p>
      
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel overflow-hidden"
          >
            <button 
              className="w-full px-6 py-4 flex items-center justify-between text-left text-white font-medium hover:bg-white/5 transition-colors focus:outline-none"
              onClick={() => setOpen(open === i ? null : i)}
            >
              {faq.q}
              {open === i ? <FiChevronUp className="text-[var(--accent-light)]" /> : <FiChevronDown className="text-gray-400" />}
            </button>
            <motion.div 
              initial={false}
              animate={{ height: open === i ? "auto" : 0, opacity: open === i ? 1 : 0 }}
              className="px-6 text-gray-300 text-sm leading-relaxed bg-black/10"
            >
              <div className="py-4 border-t border-[var(--surface-border)]">
                {faq.a}
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Help;
