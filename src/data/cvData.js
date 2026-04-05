import avatar from "../assets/avatar.jpg";

const cvData = {
  name: "Tarzz",
  role: "Frontend Developer",
  tagline:
    "Crafting high-performance, accessible, and modern web applications with React, Vite, and specialized UI libraries.",
  avatar: avatar,

  summary:
    "Highly motivated Frontend Developer with experience in building responsive and interactive web applications. Proficient in React and modern CSS, with a strong focus on clean code and performance. Proven track record of delivering user-centric digital products.",

  social: [
    { label: "GitHub", url: "https://github.com/tarzz", icon: "gh" },
    { label: "LinkedIn", url: "https://linkedin.com/in/tarzz", icon: "li" },
    { label: "Twitter", url: "https://twitter.com/tarzz", icon: "tw" },
  ],

  skills: [
    {
      category: "Frontend Stack",
      items: [
        "React (Hooks, Context, Redux)",
        "JavaScript (ES6+, Async, DOM)",
        "TypeScript (Basic)",
        "Next.js (App Router)",
        "Tailwind CSS & SCSS",
        "HTML5 & Semantic SEO",
      ],
    },
    {
      category: "Backend & Systems",
      items: [
        "Node.js (Express)",
        "RESTful API Architecture",
        "PostgreSQL & Prisma",
        "Auth (JWT, Firebase)",
      ],
    },
    {
      category: "Tools & Workflow",
      items: [
        "Git & GitHub Workflow",
        "Figma to Code",
        "Vite & Webpack",
        "Jest & Testing Library",
        "Vercel / Netlify Deployment",
      ],
    },
  ],

  experience: [
    {
      role: "Frontend Developer Intern",
      company: "Tech Studio ID",
      period: "Jan 2025 – Present",
      desc: "Architected and delivered 3 core features for a SaaS platform using React and Tailwind CSS. Improved page load time by 30% through code-splitting and asset optimization. Collaborated with designers to ensure pixel-perfect implementation of complex UI systems.",
    },
    {
      role: "Freelance Web Developer",
      company: "Independent / Self-employed",
      period: "Jan 2024 – Dec 2024",
      desc: "Successfully delivered 5+ full-stack projects for SMEs in Indonesia. Built custom landing pages and management dashboards using the React/Node stack. Managed end-to-end project lifecycles, from discovery to deployment.",
    },
    {
      role: "Digital Marketing Manager",
      company: "Artheva Group",
      period: "Aug 2023 – Jan 2024",
      desc: "Led digital marketing strategies that increased organic traffic by 40%. Managed cross-functional teams to integrate CRM tools and automate lead generation workflows.",
    },
  ],

  education: [
    {
      degree: "B.Sc. in Computer Science",
      school: "University of Indonesia",
      period: "2021 – 2025 (Expected)",
      desc: "Focusing on Software Engineering and UI/UX Design. Relevant coursework: Data Structures, Web Development, Human-Computer Interaction.",
    },
    {
      degree: "Certified Web Developer",
      school: "Dicoding Academy",
      period: "2023",
      desc: "Intensive training in modern web technologies including JavaScript, React, and Responsive Web Design.",
    },
  ],

  projects: [
    {
      title: "Simpati Konveksi",
      desc: "A production-ready ERP system for clothing manufacturers. Features order tracking, inventory management, and a customer-facing product catalog.",
      tags: ["React", "Express", "PostgreSQL", "Tailwind"],
      url: "#",
    },
    {
      title: "Artheva Landing",
      desc: "Premium landing page for a creative agency with complex scroll animations and dynamic components.",
      tags: ["React", "Framer Motion", "Vite"],
      url: "#",
    },
    {
      title: "CodeCVX Dashboard",
      desc: "Internal dashboard for managing professional portfolios, built with performance and ease-of-use in mind.",
      tags: ["React", "Redux Toolkit", "Chart.js"],
      url: "#",
    },
  ],

  contact: {
    email: "professional@tarzz.me",
    location: "Jakarta, Indonesia 🇮🇩",
    linkedin: "linkedin.com/in/tarzz",
    github: "github.com/tarzz",
  },

  myCVdocx: "/hai.docx",
};

export default cvData;
