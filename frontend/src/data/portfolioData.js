export const portfolioData = {
  personal: {
    name: "John Wesley",
    title: "Full Stack Developer",
    roles: [
      "Full Stack Developer",
      "MERN Stack Specialist",
      "AI & MultiModal RAG Builder",
      "DSA Problem Solver (200+ Solved)"
    ],
    tagline: "Computer Science student at SRKR Engineering College (9.04 CGPA) & passionate MERN Stack Developer building full-stack web applications and AI-driven platforms.",
    bio: [
      "Hi, I'm John Wesley, a Computer Science student at SRKR Engineering College (current CGPA: 9.04) and a dedicated MERN Stack Developer passionate about building end-to-end full-stack web applications.",
      "I have engineered robust applications including MultiModal RAG (an intelligent retrieval-augmented generation system), CodeSphere (a centralized coding and developer collaboration platform), and modern full-stack e-commerce systems.",
      "I actively practice Data Structures & Algorithms, having solved 200+ problems across LeetCode and GeeksforGeeks. Always curious, constantly learning, and dedicated to building software that creates tangible impact."
    ],
    email: "johnwesleybarre588@gmail.com",
    phone: "7997578243",
    location: "SRKR Engineering College, Bhimavaram, India",
    availability: "Open to Work • Available for Freelance & Hire",
    resumeUrl: "/John_Wesley_Resume_Compact.pdf",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
  },

  socials: [
    { name: "GitHub", url: "https://github.com/John-WesleyS", icon: "FiGithub" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/john-wesley-696030351/?isSelfProfile=true", icon: "FiLinkedin" },
    { name: "LeetCode", url: "https://leetcode.com/u/e0oSsPkMfr/", icon: "FiCode" },
    { name: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/profile/johnwesleyry6w", icon: "FiCode" },
    { name: "Email", url: "mailto:johnwesleybarre588@gmail.com", icon: "FiMail" },
  ],

  stats: [
    { label: "DSA Problems Solved", value: "200+" },
    { label: "Current CGPA", value: "9.04" },
    { label: "Projects Built", value: "3+" },
    { label: "Core Stack", value: "MERN" },
  ],

  skillCategories: [
    {
      category: "Frontend Development",
      description: "Building responsive, modern, and interactive user interfaces",
      skills: [
        { name: "React", icon: "SiReact" },
        { name: "JavaScript", icon: "SiJavascript" },
        { name: "Tailwind CSS", icon: "SiTailwindcss" },
        { name: "Bootstrap", icon: "SiBootstrap" },
        { name: "HTML5", icon: "SiHtml5" },
        { name: "CSS3", icon: "FiCode" }
      ]
    },
    {
      category: "Backend & Programming",
      description: "Server-side logic, RESTful APIs, and systems programming",
      skills: [
        { name: "Node.js", icon: "SiNodedotjs" },
        { name: "Express.js", icon: "SiExpress" },
        { name: "Python", icon: "SiPython" },
        { name: "Java", icon: "SiOpenjdk" },
        { name: "C", icon: "SiC" }
      ]
    },
    {
      category: "Databases and Caching",
      description: "Data storage, relational queries, caching, and vector search",
      skills: [
        { name: "MongoDB", icon: "SiMongodb" },
        { name: "SQL", icon: "SiMysql" },
        { name: "Redis", icon: "SiRedis" },
        { name: "Vector DBs", icon: "SiDatabricks" }
      ]
    },
    {
      category: "AI and Vector Database Technologies",
      description: "LLMs, RAG pipelines, and multimodal retrieval",
      skills: [
        { name: "LangChain", icon: "SiOpenai" },
        { name: "RAG", icon: "SiOpenai" },
        { name: "LLM APIs", icon: "SiOpenai" },
        { name: "FAISS/Vector Search", icon: "SiDatabricks" }
      ]
    },
    {
      category: "Tools & Problem Solving",
      description: "Development environments, API testing, and algorithms",
      skills: [
        { name: "Git & GitHub", icon: "SiGithub" },
        { name: "Postman", icon: "SiPostman" },
        { name: "VS Code", icon: "FiCode" },
        { name: "Docker", icon: "SiDocker" },
        { name: "DSA & Algorithms", icon: "SiCodeforces" }
      ]
    }
  ],

  projects: [
    {
      id: "multimodal-rag",
      title: "MultiModal RAG",
      subtitle: "Intelligent Retrieval-Augmented Generation across text and media",
      description: "An advanced Retrieval-Augmented Generation (RAG) system capable of ingesting multimodal documents, indexing vector embeddings, and answering queries with deep contextual relevance.",
      category: "Full Stack",
      featured: true,
      tags: ["Python", "RAG", "LLM", "Vector DB", "AI", "FastAPI"],
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80",
      github: "https://github.com/John-WesleyS/MultiModel-RAG",
      live: "https://github.com/John-WesleyS/MultiModel-RAG",
      highlights: [
        "Multimodal vector retrieval handling text, images, and documents",
        "High-accuracy semantic search with vector indexing",
        "Optimized prompt context window and low latency retrieval"
      ]
    },
    {
      id: "codesphere",
      title: "CodeSphere",
      subtitle: "Centralized coding and developer collaboration platform",
      description: "A centralized developer workspace enabling programmers to solve coding challenges, execute code in real-time, share snippets, and collaborate seamlessly.",
      category: "Full Stack",
      featured: true,
      tags: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
      github: "https://github.com/John-WesleyS/CodeSphere",
      live: "https://github.com/John-WesleyS/CodeSphere",
      highlights: [
        "Interactive in-browser code editor with multi-language execution",
        "Centralized hub for developer collaboration and problem solving",
        "MERN stack architecture with JWT authentication & MongoDB persistence"
      ]
    },
    {
      id: "fullstack-ecommerce",
      title: "Full-Stack E-Commerce Website",
      subtitle: "Complete full-stack shopping and checkout experience",
      description: "A modern full-stack e-commerce web application featuring product catalogs, category filtering, persistent shopping cart, and secure user authentication.",
      category: "Full Stack",
      featured: true,
      tags: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80",
      github: "https://github.com/John-WesleyS",
      live: "https://github.com/John-WesleyS",
      highlights: [
        "Complete MERN stack architecture with RESTful APIs",
        "Dynamic cart management and state persistence",
        "Responsive modern UI styled with Tailwind CSS"
      ]
    },
    {
      id: "dsa-problem-solving",
      title: "DSA Algorithms & Problem Solving",
      subtitle: "200+ Solved Challenges on LeetCode & GeeksforGeeks",
      description: "Curated collection of 200+ solved Data Structures and Algorithms problems covering Dynamic Programming, Trees, Graphs, Sorting, and Greedy approaches in Java, Python, and C.",
      category: "Backend",
      featured: false,
      tags: ["Java", "Python", "C", "Algorithms", "Data Structures", "LeetCode"],
      image: "https://images.unsplash.com/photo-1516116211227-bbc3b40d4263?auto=format&fit=crop&w=800&q=80",
      github: "https://leetcode.com/u/e0oSsPkMfr/",
      live: "https://leetcode.com/u/e0oSsPkMfr/",
      highlights: [
        "200+ problems solved across LeetCode & GeeksforGeeks",
        "Optimal time and space complexity implementations in Java, Python & C",
        "Consistent problem solving covering Trees, Graphs, DP, and Recursion"
      ]
    }
  ],

  experience: [
    {
      role: "MERN Stack Developer & Project Builder",
      company: "Independent & Open Source",
      period: "2023 - Present",
      location: "Bhimavaram, India",
      description: "Engineered full-stack web applications and AI tools including MultiModal RAG, CodeSphere coding platform, and full-stack e-commerce systems with MERN stack.",
      skills: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Python", "Docker"]
    },
    {
      role: "DSA & Problem Solving Practitioner",
      company: "LeetCode & GeeksforGeeks",
      period: "2023 - Present",
      location: "Online",
      description: "Solved 200+ algorithmic challenges in Java, Python, and C covering Dynamic Programming, Graphs, Trees, and Sorting algorithms with optimal complexity.",
      skills: ["Data Structures", "Algorithms", "Java", "Python", "C", "LeetCode"]
    }
  ],

  achievements: [
    {
      title: "Prajwalan 24hr Hackathon",
      issuer: "S.R.K.R. Engineering College",
      date: "2026",
      description: "Participated in the 2026 Prajwalan 24hr Hackathon at S.R.K.R. Engineering College."
    },
    {
      title: "Executive Body Member of Coding Club",
      issuer: "S.R.K.R. Engineering College - Coding Club",
      date: "2024 - Present",
      description: "Serving as an Executive Body Member of the Coding Club, organizing and supporting coding events and initiatives."
    }
  ],

  education: [
    {
      degree: "B.Tech in Computer Science and Engineering",
      institution: "SRKR Engineering College",
      period: "2022 - 2026 (Pursuing)",
      details: "Current CGPA: 9.04. Strong foundation in Data Structures & Algorithms, Full Stack Web Development, Database Management Systems, and Object-Oriented Programming."
    }
  ],

  faqs: [
    {
      question: "Are you available for freelance projects or full-time roles?",
      answer: "Yes! I am open to work and available for both freelance contracts and full-time software engineering roles or internships."
    },
    {
      question: "What is your core technical stack?",
      answer: "My primary expertise is the MERN stack (MongoDB, Express.js, React, Node.js) along with Tailwind CSS and Bootstrap. I also work with Python, Java, C, Docker, and AI/RAG architectures."
    },
    {
      question: "Where can I view your DSA profile and code repositories?",
      answer: "You can explore my code on GitHub (github.com/John-WesleyS) and my DSA journey on LeetCode (leetcode.com/u/e0oSsPkMfr/)."
    },
    {
      question: "How can recruiters or clients get in touch with you?",
      answer: "You can reach me directly via email at johnwesleybarre588@gmail.com, phone/WhatsApp at +91 7997578243, or send a message through the Contact page form."
    }
  ]
};
