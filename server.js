const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static('public'));

// Portfolio data — edit this object to update your site
const portfolioData = {
  personal: {
    name: "Your Full Name",
    title: "Full Stack Developer & Software Engineer",
    tagline: "Building scalable solutions with modern technology",
    email: "your.email@example.com",
    phone: "+91 00000 00000",
    location: "Mumbai, Maharashtra, India",
    linkedin: "https://linkedin.com/in/yourprofile",
    github: "https://github.com/yourusername",
    twitter: "https://twitter.com/yourhandle",
    profilePhoto: "/images/profile.jpg",    // Replace with your photo
    resumeLink: "/images/resume.pdf",        // Replace with your resume
    about: `I am a passionate software engineer with expertise in building modern web and mobile applications. 
            I thrive on solving complex problems with elegant, efficient code. With a strong foundation in 
            computer science and hands-on experience in industry, I bring both theoretical knowledge and 
            practical skills to every project I undertake.`,
  },

  stats: [
    { value: "20+", label: "Projects Built" },
    { value: "3+", label: "Years Experience" },
    { value: "5", label: "Internships" },
    { value: "10+", label: "Technologies" },
  ],

  skills: {
    technical: [
      { name: "JavaScript / TypeScript", level: 90 },
      { name: "Python", level: 85 },
      { name: "Kotlin / Android", level: 80 },
      { name: "React / Next.js", level: 88 },
      { name: "Node.js / Express", level: 82 },
      { name: "SQL & NoSQL Databases", level: 78 },
      { name: "AWS / Cloud Services", level: 70 },
      { name: "Docker & CI/CD", level: 72 },
    ],
    tools: [
      "Git & GitHub", "Figma", "Postman", "VS Code",
      "Android Studio", "Firebase", "MongoDB", "PostgreSQL",
      "Redis", "Jira", "Notion", "Linux"
    ],
    soft: [
      "Problem Solving", "Team Leadership", "Agile / Scrum",
      "Communication", "Critical Thinking", "Time Management"
    ]
  },

  projects: [
    {
      title: "AgileForge",
      description: "A production-ready offline-first agile board & team collaboration Android app built with Kotlin, MVVM Clean Architecture, Jetpack Compose, Room, Retrofit, and Material Design 3.",
      tech: ["Kotlin", "Jetpack Compose", "Room DB", "Hilt", "Retrofit"],
      github: "https://github.com/yourusername/agileforge",
      live: "#",
      image: "/images/project1.jpg",   // Add your project screenshot
      featured: true,
    },
    {
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with real-time inventory management, payment integration, and an admin dashboard supporting 10,000+ products.",
      tech: ["React", "Node.js", "PostgreSQL", "Stripe", "AWS"],
      github: "https://github.com/yourusername/ecommerce",
      live: "#",
      image: "/images/project2.jpg",
      featured: true,
    },
    {
      title: "AI Chat Application",
      description: "Real-time AI-powered chat app with natural language processing, multi-room support, and end-to-end encryption for secure communications.",
      tech: ["Python", "FastAPI", "WebSockets", "OpenAI API", "Redis"],
      github: "https://github.com/yourusername/ai-chat",
      live: "#",
      image: "/images/project3.jpg",
      featured: true,
    },
    {
      title: "Data Analytics Dashboard",
      description: "Interactive business intelligence dashboard with real-time data visualization, custom reporting, and automated insights for enterprise clients.",
      tech: ["React", "D3.js", "Python", "MongoDB", "Docker"],
      github: "https://github.com/yourusername/dashboard",
      live: "#",
      image: "/images/project4.jpg",
      featured: false,
    },
    {
      title: "DevOps Pipeline Tool",
      description: "Automated CI/CD pipeline management tool that reduced deployment time by 60% across multiple microservices with health monitoring.",
      tech: ["Go", "Docker", "Kubernetes", "Jenkins", "Grafana"],
      github: "https://github.com/yourusername/devops-tool",
      live: "#",
      image: "/images/project5.jpg",
      featured: false,
    },
    {
      title: "Social Media Scheduler",
      description: "Multi-platform social media content scheduler with AI-generated captions, analytics tracking, and team collaboration features.",
      tech: ["Vue.js", "Node.js", "MySQL", "OpenAI", "Cron Jobs"],
      github: "https://github.com/yourusername/social-scheduler",
      live: "#",
      image: "/images/project6.jpg",
      featured: false,
    }
  ],

  education: [
    {
      degree: "Bachelor of Engineering in Computer Science",
      institution: "Your University Name",
      location: "City, State",
      period: "2021 – 2025",
      grade: "CGPA: 8.5 / 10",
      highlights: [
        "Data Structures & Algorithms",
        "Operating Systems",
        "Database Management Systems",
        "Computer Networks",
        "Software Engineering"
      ]
    },
    {
      degree: "Higher Secondary Certificate (HSC) — Science",
      institution: "Your College Name",
      location: "City, State",
      period: "2019 – 2021",
      grade: "Percentage: 90%",
      highlights: [
        "Physics", "Chemistry", "Mathematics", "Computer Science"
      ]
    }
  ],

  internships: [
    {
      role: "Software Development Intern",
      company: "Tech Company Name",
      location: "Mumbai, India",
      period: "Jun 2024 – Aug 2024",
      type: "Full-time",
      description: "Developed and maintained RESTful APIs serving 50,000+ daily active users. Implemented caching strategies that reduced response time by 40%.",
      achievements: [
        "Built 3 major features shipped to production",
        "Reduced API response time by 40% using Redis caching",
        "Wrote 200+ unit and integration tests achieving 95% coverage",
        "Collaborated with a cross-functional team of 8 engineers"
      ],
      tech: ["Node.js", "React", "PostgreSQL", "Redis", "AWS"],
      logo: "/images/company1.png"
    },
    {
      role: "Android Development Intern",
      company: "Startup Name",
      location: "Remote",
      period: "Jan 2024 – Mar 2024",
      type: "Remote",
      description: "Designed and implemented core Android app features using Kotlin and Jetpack Compose for a fintech startup with 10,000+ downloads.",
      achievements: [
        "Developed offline-first architecture using Room DB",
        "Improved app performance by 35% through optimization",
        "Integrated payment gateway and UPI support",
        "Mentored 2 junior interns on best practices"
      ],
      tech: ["Kotlin", "Jetpack Compose", "Room", "Hilt", "Retrofit"],
      logo: "/images/company2.png"
    },
    {
      role: "Data Science Intern",
      company: "Analytics Firm",
      location: "Pune, India",
      period: "May 2023 – Jul 2023",
      type: "On-site",
      description: "Analyzed large datasets and built machine learning models to predict customer churn with 87% accuracy for B2B SaaS clients.",
      achievements: [
        "Built ML model with 87% prediction accuracy",
        "Processed and cleaned datasets of 1M+ records",
        "Created interactive dashboards using Power BI",
        "Automated weekly reporting saving 10 hours/week"
      ],
      tech: ["Python", "Pandas", "Scikit-learn", "SQL", "Power BI"],
      logo: "/images/company3.png"
    }
  ],

  certifications: [
    { name: "AWS Certified Solutions Architect", issuer: "Amazon Web Services", year: "2024", icon: "☁️" },
    { name: "Google Associate Android Developer", issuer: "Google", year: "2023", icon: "📱" },
    { name: "Meta Front-End Developer", issuer: "Meta / Coursera", year: "2023", icon: "⚛️" },
    { name: "Python for Data Science", issuer: "IBM / Coursera", year: "2022", icon: "🐍" },
  ],

  achievements: [
    { title: "HackerRank 5-Star Coder", desc: "Problem Solving & Python", icon: "⭐" },
    { title: "Smart India Hackathon", desc: "National Finalist 2023", icon: "🏆" },
    { title: "Open Source Contributor", desc: "50+ PRs merged", icon: "🌐" },
    { title: "College Topper", desc: "Top 5% of batch", icon: "🎓" },
  ],

  contact: {
    availability: "Open to full-time roles & freelance projects",
    responseTime: "Usually within 24 hours"
  }
};

app.get('/', (req, res) => {
  res.render('index', { data: portfolioData });
});

app.listen(PORT, () => {
  console.log(`\n🚀 Portfolio running at http://localhost:${PORT}\n`);
});
