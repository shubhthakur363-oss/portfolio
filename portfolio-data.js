/**
 * Portfolio Data Configuration
 * Shubh Thakur - B.Tech CSE (AI/ML) Student
 * 
 * Edit this file anytime to update your stats, links, projects, or educational details.
 */

const PORTFOLIO_DATA = {
  profile: {
    name: "Shubh Thakur",
    title: "CSE (AI/ML) Student | Aspiring AI/ML Engineer | Problem Solver",
    degree: "B.Tech Computer Science & Engineering (Artificial Intelligence & Machine Learning)",
    semester: "3rd Semester",
    location: "India",
    statusBadge: "Open to Internships & Opportunities",
    email: "[Add Email]", // Replace with your real email when ready
    bio: {
      hero: "I'm a Computer Science student passionate about Artificial Intelligence, Machine Learning, Data Structures & Algorithms, and software development. I'm continuously building my programming skills and working on practical projects.",
      about: "I am a B.Tech CSE (AI/ML) student currently in my 3rd semester. My main interests include Artificial Intelligence, Machine Learning, Data Structures & Algorithms, programming, and software development. I am currently strengthening my Java and DSA fundamentals while exploring Python, machine learning, and data technologies."
    },
    socialLinks: {
      github: "https://github.com/shubhthakur363-oss",
      linkedin: "https://www.linkedin.com/in/shubh-thakur-267242381/",
      leetcode: "https://leetcode.com/u/Shubh_Thakur/"
    }
  },

  aboutHighlights: [
    { label: "Current Level", value: "3rd Semester", icon: "graduation-cap", note: "Active Academic Term" },
    { label: "Degree Track", value: "CSE (AI/ML)", icon: "cpu", note: "Core & Applied Focus" },
    { label: "Interest", value: "AI/ML Enthusiast", icon: "brain", note: "Data, Models & Neural Nets" },
    { label: "Core Foundation", value: "DSA Learner", icon: "code-2", note: "Java & Problem Solving" }
  ],

  // Real LeetCode Problem Solving Statistics
  problemSolving: {
    totalSolved: 33,
    totalDisplay: "33+",
    breakdown: [
      { language: "Python", count: 22, color: "#38bdf8", percentage: 67 },
      { language: "Java", count: 11, color: "#f97316", percentage: 33 }
    ],
    summaryNote: "Currently improving my problem-solving and DSA skills through consistent LeetCode practice.",
    skillsTags: [
      "Arrays",
      "Strings",
      "Sorting",
      "Math",
      "Hash Table",
      "Binary Search",
      "Dynamic Programming",
      "Divide and Conquer",
      "Trie"
    ],
    profileUrl: "https://leetcode.com/u/Shubh_Thakur/"
  },

  // Skills Grouped Categorically (No fake 95% bars)
  skills: [
    {
      category: "Programming Languages",
      id: "programming",
      icon: "terminal",
      items: [
        { name: "Java", level: "Core / Problem Solving", highlight: true },
        { name: "Python", level: "Core / AI & ML", highlight: true },
        { name: "C", level: "Foundational Programming" },
        { name: "SQL", level: "Relational Queries" }
      ]
    },
    {
      category: "AI & Data Science",
      id: "aiml",
      icon: "brain-circuit",
      items: [
        { name: "Machine Learning", level: "Foundations & Algorithms", highlight: true },
        { name: "NumPy", level: "Numerical Computing" },
        { name: "Pandas", level: "Data Manipulation" },
        { name: "Matplotlib", level: "Data Visualization" },
        { name: "Seaborn", level: "Statistical Graphics" },
        { name: "Scikit-learn", level: "Model Building" }
      ]
    },
    {
      category: "Computer Science Core",
      id: "cs-core",
      icon: "book-open",
      items: [
        { name: "Data Structures & Algorithms", level: "Active LeetCode Practice", highlight: true },
        { name: "Object-Oriented Programming", level: "OOP in Java & Python", highlight: true },
        { name: "DBMS", level: "Database Concepts" },
        { name: "Operating Systems", level: "Core Fundamentals" },
        { name: "Digital Logic", level: "Hardware & Circuit Basics" }
      ]
    },
    {
      category: "Web & Developer Tools",
      id: "tools",
      icon: "wrench",
      items: [
        { name: "HTML5", level: "Semantic Markup" },
        { name: "CSS3", level: "Modern Layouts & Flex/Grid" },
        { name: "JavaScript", level: "Interactive Web" },
        { name: "Git", level: "Version Control" },
        { name: "GitHub", level: "Collaboration & Repos" },
        { name: "VS Code", level: "Development Environment" },
        { name: "MySQL", level: "Relational DB Engine" }
      ]
    }
  ],

  // Real Projects & Transparent Future Placeholders
  projects: [
    {
      title: "Terra Dashboard",
      tagline: "Real-world web dashboard application repository on GitHub.",
      type: "Featured Project",
      status: "Public Repository",
      description: "A functional dashboard project built to visualize data, monitor key metrics, and demonstrate practical frontend & data presentation capabilities.",
      tags: ["Dashboard", "Analytics", "Web Development", "GitHub"],
      githubUrl: "https://github.com/shubhthakur363-oss/terra-dashboard",
      isLive: true,
      featured: true
    },
    {
      title: "Personal Portfolio Website",
      tagline: "Modern, recruiter-focused developer portfolio & interactive showcase.",
      type: "Featured Project",
      status: "Public Repository",
      description: "A fast, responsive portfolio website featuring real LeetCode statistics, glassmorphic UI, custom neural background canvas, and modular data management.",
      tags: ["HTML5", "CSS3", "JavaScript", "Canvas API", "Responsive UI"],
      githubUrl: "https://github.com/shubhthakur363-oss/portfolio",
      isLive: true,
      featured: true
    },
    {
      title: "Machine Learning Project",
      tagline: "Applied Machine Learning Model & Pipeline",
      type: "Upcoming Project",
      status: "Coming Soon",
      description: "An upcoming practical machine learning system focusing on exploratory data analysis, feature engineering, and model training using Python, Scikit-learn, and data science libraries.",
      tags: ["Python", "Machine Learning", "Scikit-learn", "Pandas"],
      githubUrl: "https://github.com/shubhthakur363-oss",
      isLive: false,
      featured: false
    },
    {
      title: "DSA / Java Project",
      tagline: "Algorithmic Problem Solving & Data Structures Implementation",
      type: "Upcoming Project",
      status: "Coming Soon",
      description: "An upcoming software project demonstrating clean Object-Oriented Programming (OOP) in Java, custom data structure implementations, and optimized algorithmic solutions.",
      tags: ["Java", "DSA", "OOP", "Algorithms"],
      githubUrl: "https://github.com/shubhthakur363-oss",
      isLive: false,
      featured: false
    }
  ],

  // Education Timeline
  education: [
    {
      degree: "B.Tech in Computer Science & Engineering (AI/ML)",
      institution: "[Add College Name]",
      timeline: "Current — 3rd Semester",
      expectedGraduation: "[Add Graduation Year]",
      description: "Pursuing Bachelor of Technology with specialized coursework in Artificial Intelligence, Machine Learning, Data Structures, Algorithms, Object-Oriented Programming, and Core CS disciplines.",
      coursework: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming (Java)",
        "Database Management Systems",
        "Operating Systems",
        "Discrete Mathematics",
        "AI & Machine Learning Fundamentals"
      ]
    }
  ],

  // Currently Learning Topics
  currentlyLearning: [
    {
      title: "Java & DSA",
      category: "Core Problem Solving",
      icon: "code",
      focus: "Mastering trees, graphs, dynamic programming, and writing clean, optimal Java code."
    },
    {
      title: "Machine Learning",
      category: "AI Track",
      icon: "sparkles",
      focus: "Understanding regression, classification, clustering algorithms and model validation."
    },
    {
      title: "Python for Data Science",
      category: "Data Stack",
      icon: "file-code",
      focus: "Leveraging NumPy, Pandas, Matplotlib, and Seaborn for deep exploratory analysis."
    },
    {
      title: "Object-Oriented Programming",
      category: "Software Design",
      icon: "boxes",
      focus: "Encapsulation, Inheritance, Polymorphism, Abstraction, and design patterns in Java."
    },
    {
      title: "Operating Systems",
      category: "Computer Science",
      icon: "layers",
      focus: "Process scheduling, memory management, concurrency, synchronization, and storage."
    },
    {
      title: "Data Visualization",
      category: "Data Storytelling",
      icon: "bar-chart-3",
      focus: "Designing intuitive, insightful statistical plots and dashboard metrics."
    },
    {
      title: "Algorithmic Problem Solving",
      category: "Competitive & Interview Prep",
      icon: "target",
      focus: "Daily LeetCode practice targeting medium/hard patterns and optimal complexity."
    }
  ],

  // Certifications & Achievements (Placeholders for future additions)
  certifications: [
    {
      title: "[Add Certification]",
      issuer: "Authorized Provider (e.g. Coursera / Oracle / DeepLearning.AI)",
      year: "Upcoming / In Progress",
      type: "Certification Placeholder",
      description: "Currently working on industry-recognized credentials in AI/ML and Java Programming."
    },
    {
      title: "[Add Certification]",
      issuer: "Authorized Provider",
      year: "Upcoming / In Progress",
      type: "Certification Placeholder",
      description: "Dedicated to continuous upskilling and completing verified course tracks."
    },
    {
      title: "[Add Achievement]",
      issuer: "Coding Platform / Academic / Hackathon",
      year: "Upcoming",
      type: "Milestone Placeholder",
      description: "Active participation in coding contests, problem-solving streaks, and university milestones."
    },
    {
      title: "[Add Hackathon / Competition]",
      issuer: "Hackathon Organizer / Tech Community",
      year: "Upcoming",
      type: "Competition Placeholder",
      description: "Preparing to build collaborative solutions and present real-world software prototypes."
    }
  ]
};

// Freeze to prevent unintentional mutation in runtime
if (typeof Object.freeze === "function") {
  Object.freeze(PORTFOLIO_DATA);
}
