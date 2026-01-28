// ============================================
// PORTFOLIO CONFIGURATION
// Update this file with your personal information
// ============================================

export const portfolioConfig = {
  // Personal Information
  name: "Ajith Kumar",
  title: "Full Stack Developer",
  tagline: "Building digital experiences that matter",
  email: "gopimanickam11@e=gmail.com",
  location: "Chennai, India",
  
  // Social Links
  social: {
    github: "https://github.com/Ajith543",
    linkedin: "https://www.linkedin.com/in/ajith-kumar-g1",
    // twitter: "https://twitter.com/yourusername",
  },

  // About Section
  about: {
    description: `I'm a passionate developer with expertise in building modern web applications. 
    With a focus on clean code and user experience, I create solutions that make a difference.
    
    I love working with cutting-edge technologies and continuously learning new things.`,
    yearsOfExperience: 1,
    projectsCompleted: 5,
    // happyClients: ,
  },

  // Skills
  skills: [
    { name: "React", level: 95 },
    { name: "TypeScript", level: 90 },
    { name: "Node.js", level: 85 },
    { name: "Python", level: 80 },
    { name: "PostgreSQL", level: 85 },
    { name: "MySql", level: 75 },
    { name: "Fast-API", level: 80 },
    { name: "Next.js", level: 85 },
  ],

  // Tech Stack (for display)
  techStack: [
    "React", "Next.js", "TypeScript", "Node.js", 
    "Python", "PostgreSQL", "HTML", "CSS",
    "JavaScript", "Next.js", "Fast-Api", "Vercel","MySql"
  ],

  // Projects
  projects: [
    {
      title: "E-Commerce Platform",
      description: "A full-featured e-commerce solution with real-time inventory, payment processing, and analytics dashboard.",
      technologies: ["React", "Node.js", "PostgreSQL", "Stripe"],
      image: "/placeholder.svg",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/yourusername/project",
      featured: true,
    },
    {
      title: "Task Management App",
      description: "Collaborative task management with real-time updates, team workspaces, and advanced filtering.",
      technologies: ["Next.js", "TypeScript", "Prisma", "WebSocket"],
      image: "/placeholder.svg",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/yourusername/project",
      featured: true,
    },
    {
      title: "AI Content Generator",
      description: "AI-powered content generation tool with multiple templates and export options.",
      technologies: ["Python", "FastAPI", "OpenAI", "React"],
      image: "/placeholder.svg",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/yourusername/project",
      featured: true,
    },
    {
      title: "Analytics Dashboard",
      description: "Real-time analytics dashboard with customizable widgets and data visualization.",
      technologies: ["React", "D3.js", "Node.js", "MongoDB"],
      image: "/placeholder.svg",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/yourusername/project",
      featured: false,
    },
  ],

  // Experience
  experience: [
    {
      company: "Tech Company",
      role: "Senior Full Stack Developer",
      period: "2022 - Present",
      description: "Leading development of scalable web applications and mentoring junior developers.",
    },
    {
      company: "Startup Inc",
      role: "Full Stack Developer",
      period: "2020 - 2022",
      description: "Built core features for a SaaS platform serving thousands of users.",
    },
    {
      company: "Digital Agency",
      role: "Frontend Developer",
      period: "2018 - 2020",
      description: "Created responsive web applications for various clients across industries.",
    },
  ],

  // Resume/CV link (optional)
  resumeUrl: "/resume.pdf",
};

export type PortfolioConfig = typeof portfolioConfig;
