# 🚀 John Wesley - Developer Portfolio & Admin CMS

A high-performance, interactive, and modern developer portfolio built with **React 19**, **Vite**, **Tailwind CSS v4**, and **Framer Motion**. Features dynamic canvas starfield animations (`tsParticles`), interactive project showcases, customizable skill metrics, contact form with toast notifications, and an integrated **Admin CMS Panel**.

![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.2-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.38-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)

---

## 🌟 Features

- **⚡ Modern Tech Stack**: Powered by **React 19**, **Vite 8**, and **Tailwind CSS v4** for ultra-fast performance and HMR.
- **🌌 Interactive Starfield Background**: Dynamic, customizable particle canvas generated via `@tsparticles/react` & `@tsparticles/slim`.
- **🎨 Glassmorphism & Micro-animations**: Sleek dark theme UI featuring glassmorphic cards, gradient accents, fluid hover states, and **Framer Motion** entry animations.
- **📱 Fully Responsive**: Custom layouts tailored for seamless viewports across mobile, tablet, desktop, and ultra-wide displays.
- **🚀 Dynamic Hero Section**: Animated typewriter role rotators, quick stats counters (DSA Solved, CGPA, Projects), tech marquee, and fast CTA actions.
- **📂 Portfolio Showcase**: Searchable and filterable project grid (MERN, Full Stack, AI RAG) with modal detail overlays, live preview links, and GitHub repository links.
- **📊 Interactive Skill Metrics**: Categorized technical proficiency bars (Frontend, Backend, Databases, Tools) with smooth animated fill levels.
- **⏳ Timeline Experience & Education**: Chronological visual career timeline highlighting internships, certifications, and academic achievements.
- **✉️ Interactive Contact System**: Responsive contact form integrated with **React Hot Toast** feedback and direct social links.
- **🛠️ Integrated Admin Panel**: Admin CMS routing (`/admin`) for viewing, updating, and managing portfolio items, skills, messages, and settings.

---

## 🛠️ Tech Stack & Libraries

### **Core Framework & Build Tool**
- [React 19](https://react.dev/) - Frontend component library
- [Vite 8](https://vitejs.dev/) - Lightning-fast frontend build tool and dev server

### **Styling & UI Components**
- [Tailwind CSS v4](https://tailwindcss.com/) - Utility-first CSS framework
- [PostCSS](https://postcss.org/) & [Autoprefixer](https://github.com/postcss/autoprefixer) - CSS transformations
- [Framer Motion](https://framer.com/motion) - Motion library for fluid React animations
- [React Icons](https://react-icons.github.io/react-icons/) - Feather & FontAwesome icon suites
- [@tsparticles/react](https://particles.js.org/) - Canvas particle background effects
- [React Hot Toast](https://react-hot-toast.com/) - Elegant, customizable toast notifications

### **Routing & Data Handling**
- [React Router DOM v7](https://reactrouter.com/) - Client-side SPA routing
- [Axios](https://axios-http.com/) - HTTP client for backend/API integrations

---

## 📁 Project Architecture

```
Portfolio/
├── frontend/
│   ├── public/                 # Static assets & favicon
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   │   ├── common/         # Buttons, Badges, GlassCards, SectionHeaders
│   │   │   ├── contact/        # ContactForm & social links
│   │   │   ├── experience/     # Timeline items & education cards
│   │   │   ├── home/           # Hero, QuickStats, TechMarquee
│   │   │   ├── layout/         # Navbar, Footer, Main Layout wrapper
│   │   │   ├── projects/       # ProjectCard, ProjectFilter, Detail Modals
│   │   │   ├── skills/         # SkillCategory & progress indicators
│   │   │   └── StarBackground.jsx # Canvas particles background component
│   │   ├── data/
│   │   │   └── portfolioData.js # Centralized portfolio content & configuration
│   │   ├── pages/              # Application pages (Home, About, Projects, Experience, Contact, Admin, NotFound)
│   │   ├── utils/              # Helper utilities
│   │   ├── App.jsx             # Main router & page routes
│   │   ├── main.jsx            # React root mounting
│   │   └── index.css           # Global Tailwind directives & styles
│   ├── eslint.config.js        # ESLint configuration
│   ├── tailwind.config.js      # Tailwind CSS configuration
│   ├── vite.config.js          # Vite build configuration
│   └── package.json            # Dependencies & scripts
└── README.md                   # Repository documentation
```

---

## 🚀 Getting Started

### **Prerequisites**
Ensure you have the following installed on your local machine:
- [Node.js](https://nodejs.org/) (version `18.x` or higher recommended)
- [npm](https://www.npmjs.com/) (version `9.x` or higher)

### **Installation**

1. **Clone the Repository**
   ```bash
   git clone https://github.com/John-WesleyS/Portfolio.git
   cd Portfolio/frontend
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start the Development Server**
   ```bash
   npm run dev
   ```
   The application will run locally at `http://localhost:5173` (or the port specified in your console).

---

## 📜 Available NPM Scripts

In the `frontend` directory, you can run:

| Command | Description |
| :--- | :--- |
| `npm run dev` | Launches the Vite development server with Hot Module Replacement (HMR). |
| `npm run build` | Bundles the application for production inside the `dist` folder. |
| `npm run preview` | Serves the production build locally for testing. |
| `npm run lint` | Runs ESLint to check for code quality and syntax issues. |

---

## ⚙️ Customization & Updating Content

All main portfolio content (bio, social links, quick stats, skills, projects, work experience) is centralized in `src/data/portfolioData.js`.

To update the portfolio for your own profile:
1. Open [`frontend/src/data/portfolioData.js`](file:///c:/Users/LENOVO/Desktop/web-dev-proj/Portfolio/frontend/src/data/portfolioData.js).
2. Edit the `personal`, `socials`, `stats`, `skillCategories`, `projects`, and `experience` objects with your information.
3. Save the file – Vite will instantly reflect the changes with HMR.

---

## 👨‍💻 Author

**John Wesley**
- **Title**: Full Stack Developer | MERN & AI RAG Builder
- **Education**: Computer Science Student at SRKR Engineering College (CGPA: 9.04)
- **GitHub**: [@John-WesleyS](https://github.com/John-WesleyS)
- **LinkedIn**: [John Wesley](https://www.linkedin.com/in/john-wesley-696030351/)
- **LeetCode**: [e0oSsPkMfr](https://leetcode.com/u/e0oSsPkMfr/)
- **Email**: [johnwesleybarre588@gmail.com](mailto:johnwesleybarre588@gmail.com)

---

## 📄 License

This project is licensed under the **MIT License** - feel free to use it as a foundation for your own portfolio!
