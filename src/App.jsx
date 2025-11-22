import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Github, Linkedin, Mail, Sun, Moon, Link, BookOpen, GraduationCap, Code, Briefcase, Zap, Terminal } from 'lucide-react';

// --- Data Structure derived from the Resume ---
const DATA = {
  name: "Mohammad Shahnawaz",
  title: "Machine Learning & AI Developer",
  bioSummary: "A passionate Machine Learning and AI Developer with expertise in RAG pipelines, NLP, and full-stack development. Proven ability to optimize model performance, contribute to large-scale open-source projects, and drive innovation with technologies like Google Gemini, PyTorch, and React.",
  email: "mshahnawaz1.dev@gmail.com",
  github: "https://github.com/Mshahnawaz1",
  linkedin: "https://linkedin.com/in/Mshahnawaz1",
  sections: [
    { id: 'experience', title: 'Experience' },
    { id: 'projects', title: 'Projects' },
    { id: 'skills', title: 'Skills' },
    { id: 'education', title: 'Education & Certifications' },
  ],
  experience: [
    {
      title: "Machine Learning Intern",
      company: "Cognify Softwares",
      date: "June 2025 - July 2025",
      bullets: [
        "Developed and tuned ML models (Logistic Regression, SVM) using Scikit-learn, driving an impressive 87% accuracy.",
        "Performed data processing and visualization on 50K+ records utilizing Python libraries like Pandas and NumPy, which improved data quality and model insights.",
        "Applied K-Means Clustering and other unsupervised learning techniques to explore and uncover hidden data patterns, enabling optimized segmentation.",
        "Improved ML pipeline efficiency by 30% through dedicated debugging and performance optimization."
      ]
    },
    {
      title: "Open source Contributor",
      company: "Metabrainz Foundation (Listenbrainz)",
      date: "Mar 2025 - Present",
      bullets: [
        "Contributed to the React codebase by implementing persistent volume storage using LocalStorage, enabling user preferences across sessions.",
        "Synchronized player state with global context, improving consistency between UI controls and playback engine.",
        "Collaborated with maintainers through pull requests and code reviews, gaining hands-on experience with large-scale React codebases."
      ]
    }
  ],
  projects: [
    {
      title: "AI-Powered Document Assistant",
      description: "Built RAG-based assistant for contextual document querying, achieving 92% accuracy (cosine ≥ 0.85). Demonstrates expertise in RAG Pipelines and Document Embeddings.",
      technologies: ["FastAPI", "Chroma DB", "Google Gemini", "Docker", "RAG"],
      links: [{ icon: Link, url: "#", label: "Live Demo" }]
    },
    {
      title: "Local Text Summarizer",
      description: "A text summarization app built using T5-small and PyTorch, featuring a deployed Flask backend with REST API access.",
      technologies: ["NLP", "PyTorch", "Hugging Face", "LLM (T5)", "Flask"],
      links: [{ icon: Github, url: "#", label: "GitHub" }]
    },
    {
      title: "Irrigo Smart Irrigation System",
      description: "ML-based irrigation system integrating soil, weather, and crop data to reduce water use by 30% and automate pump control.",
      technologies: ["Flask", "Random Forest", "IoT (ESP8266)", "C++", "ML Regression/Classification"],
      links: [{ icon: Github, url: "#", label: "GitHub" }]
    }
  ],
  skills: {
    "Languages": ["Python", "JavaScript", "SQL", "C", "HTML/CSS"],
    "Libraries/Frameworks": ["PyTorch", "Hugging Face", "FastAPI", "Scikit-learn", "Flask", "Django", "React", "OpenCV"],
    "Developer Tools": ["Git", "Docker", "Google Colab", "Jupyter Notebook"],
    "Soft Skills": ["Analytical Thinking", "Problem Solving", "Team Collaboration", "Adaptability", "Continuous Learning"],
  },
  education: [
    {
      institution: "Guru Ghasidas Vishwavidyalaya",
      degree: "B.Tech in Electronics and Communication",
      details: "CGPA: 7.9",
      date: "2021 - 2025 (expected)"
    },
    {
      institution: "Doon Public School",
      degree: "Physics and Maths",
      details: "High School",
      date: "2019 - 2021"
    }
  ],
  certifications: [
    "Ranked in the top 1% (among 33,131 students) in the IoT certification course by IIT Kharagpur (NPTEL).",
    "Completed CS50's AI with Python.",
    "Completed CS50x - Introduction to Computer Science."
  ]
};

// --- Visual Components & Effects ---

// Geometric Hexagon Pattern (SVG background)
const DarkHexagonPattern = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cdefs%3E%3Cpattern id='hexagons' width='100' height='100' patternUnits='userSpaceOnUse' viewBox='-50 -50 100 100'%3E%3Cg transform='scale(0.3) translate(0 10)'%3E%3Cpath fill='none' stroke='%23f97316' stroke-opacity='0.3' stroke-width='2' d='M0 -50 L43.3 -25 L43.3 25 L0 50 L-43.3 25 L-43.3 -25 Z'/%3E%3C/g%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23hexagons)'/%3E%3C/svg%3E`;

const LightHexagonPattern = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cdefs%3E%3Cpattern id='hexagons' width='100' height='100' patternUnits='userSpaceOnUse' viewBox='-50 -50 100 100'%3E%3Cg transform='scale(0.3) translate(0 10)'%3E%3Cpath fill='none' stroke='%23000000' stroke-opacity='0.15' stroke-width='2' d='M0 -50 L43.3 -25 L43.3 25 L0 50 L-43.3 25 L-43.3 -25 Z'/%3E%3C/g%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23hexagons)'/%3E%3C/svg%3E`;


// Texture, Grid, and Glowing Orbs
const BackgroundEffects = ({ isDarkMode }) => (
  <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
    {/* Noise Texture Overlay - Creates a film grain effect */}
    <div className={`absolute inset-0 opacity-[0.07] mix-blend-overlay pointer-events-none z-10`} 
         style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
    />

    {/* Geometric Hexagon Pattern */}
    <div 
      className="absolute inset-0 opacity-100" 
      style={{ 
        backgroundImage: `url(${isDarkMode ? DarkHexagonPattern : LightHexagonPattern})`,
        backgroundSize: '100px 100px',
      }} 
    />
    
    {/* Glowing Orbs (Copper/Orange) - Increased opacity for better contrast against dark background */}
    <div className={`absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] rounded-full blur-3xl opacity-25 animate-pulse-slow ${isDarkMode ? 'bg-orange-700/40' : 'bg-orange-300/60'}`} />
    <div className={`absolute bottom-[-10%] right-[-10%] w-[30rem] h-[30rem] rounded-full blur-3xl opacity-20 animate-pulse-slower ${isDarkMode ? 'bg-amber-700/40' : 'bg-amber-300/60'}`} />
  </div>
);

// Custom Hook for Scroll-Aware Visibility
const useVisibility = (options = { threshold: 0.1 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target); // Only animate once
      }
    }, options);

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        observer.unobserve(ref.current);
      }
    };
  }, [options]);

  return [ref, isVisible];
};

// Animated Section Component
const AnimatedSection = ({ children, delay = 0 }) => {
  const [ref, isVisible] = useVisibility();
  return (
    <div
      ref={ref}
      className={`transform transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// Social Link Component
const SocialLink = ({ href, Icon }) => (
  <a
    className="block text-gray-500 dark:text-zinc-400 hover:text-orange-600 dark:hover:text-orange-400 transition-colors transform hover:scale-110 duration-200"
    href={href}
    target="_blank"
    rel="noopener noreferrer"
  >
    <Icon className="h-6 w-6" />
  </a>
);


// --- Main Content Sections (Unchanged) ---

const ExperienceSection = ({ experience }) => (
  <section id="experience" className="mb-24 lg:mb-32 pt-2 scroll-mt-24">
    <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-gray-100 border-l-4 border-orange-500 pl-4">Experience <Briefcase className="inline h-6 w-6 ml-2 text-orange-500" /></h2>
    <div className="space-y-12">
      {experience.map((job, index) => (
        <AnimatedSection key={index} delay={index * 100}>
          <div className="group relative grid pb-1 transition-all rounded-lg p-4 hover:bg-orange-50 dark:hover:bg-zinc-900/60 hover:shadow-[0_4px_20px_-10px_rgba(249,115,22,0.1)] border border-transparent hover:border-orange-200 dark:hover:border-orange-900/30">
            <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-zinc-400 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
              {job.date}
            </header>
            <div className="z-10">
              <h3 className="font-medium leading-snug text-gray-900 dark:text-gray-100">
                <span className="group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors text-lg">{job.title}</span>
                <span className="text-gray-400 dark:text-zinc-600"> · </span>
                <span className="text-gray-700 dark:text-zinc-300">{job.company}</span>
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-gray-600 dark:text-zinc-400 leading-relaxed">
                {job.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="mr-2 mt-1.5 h-1.5 w-1.5 min-w-[6px] rounded-full bg-orange-400 dark:bg-orange-600 opacity-80"></span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </AnimatedSection>
      ))}
    </div>
  </section>
);

const ProjectsSection = ({ projects }) => (
  <section id="projects" className="mb-24 lg:mb-32 pt-2 scroll-mt-24">
    <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-gray-100 border-l-4 border-orange-500 pl-4">Projects <Zap className="inline h-6 w-6 ml-2 text-orange-500" /></h2>
    <div className="space-y-12">
      {projects.map((project, index) => (
        <AnimatedSection key={index} delay={index * 100}>
          <div className="group relative grid pb-1 transition-all rounded-lg p-4 hover:bg-orange-50 dark:hover:bg-zinc-900/60 hover:shadow-[0_4px_20px_-10px_rgba(249,115,22,0.1)] border border-transparent hover:border-orange-200 dark:hover:border-orange-900/30">
            <header className="z-10 mb-2 mt-1 text-sm font-semibold uppercase tracking-wide text-gray-500 flex items-start group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
              <Code className="h-4 w-4 mr-2 mt-0.5" />
              AI/ML/IoT
            </header>
            <div className="z-10">
              <h3 className="font-medium leading-snug text-gray-900 dark:text-gray-100 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors flex items-center gap-2 text-xl">
                {project.title}
                <span className="inline-block h-2 w-2 rounded-full bg-orange-500 opacity-0 group-hover:opacity-100 transition-opacity"></span>
              </h3>
              <p className="mt-2 text-base text-gray-600 dark:text-zinc-400 leading-relaxed">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="flex items-center rounded-full bg-orange-100/80 dark:bg-orange-900/20 px-3 py-1 text-xs font-medium text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-900/30">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex gap-4">
                {project.links.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-sm font-medium text-gray-600 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
                  >
                    <link.icon className="h-4 w-4 mr-2" />
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>
      ))}
    </div>
  </section>
);

const SkillsSection = ({ skills }) => (
  <section id="skills" className="mb-24 lg:mb-32 pt-2 scroll-mt-24">
    <h2 className="text-3xl font-bold mb-10 text-gray-900 dark:text-gray-100 border-l-4 border-orange-500 pl-4">Skills <Terminal className="inline h-6 w-6 ml-2 text-orange-500" /></h2>
    <div className="space-y-10">
      {Object.entries(skills).map(([category, list], index) => (
        <AnimatedSection key={category} delay={index * 100}>
          <h3 className="text-lg font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400 mb-4">{category}</h3>
          <div className="flex flex-wrap gap-3">
            {list.map((skill, idx) => (
              <div 
                key={idx} 
                className="group relative flex items-center rounded-lg bg-white dark:bg-zinc-900/80 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-zinc-800 shadow-sm transition-all hover:-translate-y-1 hover:shadow-[0_4px_12px_-2px_rgba(249,115,22,0.2)] hover:border-orange-300 dark:hover:border-orange-700/50"
              >
                <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-orange-100 to-transparent opacity-0 group-hover:opacity-20 dark:from-orange-900 transition-opacity duration-300"></span>
                <span className="relative z-10 group-hover:text-orange-700 dark:group-hover:text-orange-300 transition-colors">{skill}</span>
              </div>
            ))}
          </div>
        </AnimatedSection>
      ))}
    </div>
  </section>
);

const EducationSection = ({ education, certifications }) => (
  <section id="education" className="mb-24 lg:mb-32 pt-2 scroll-mt-24">
    <h2 className="text-3xl font-bold mb-10 text-gray-900 dark:text-gray-100 border-l-4 border-orange-500 pl-4">Education & Certs <GraduationCap className="inline h-6 w-6 ml-2 text-orange-500" /></h2>
    <div className="space-y-12">
      {/* Education */}
      <div className="space-y-8">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 flex items-center mb-4">
           <GraduationCap className="h-5 w-5 mr-3 text-orange-500" /> Academic History
        </h3>
        {education.map((item, index) => (
          <AnimatedSection key={index} delay={index * 100}>
            <div className="border-l-2 border-gray-200 dark:border-zinc-800 pl-4">
              <header className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-zinc-400 mt-1">
                {item.date}
              </header>
              <h4 className="font-bold text-lg text-gray-900 dark:text-gray-100 hover:text-orange-600 dark:hover:text-orange-400 transition-colors mt-1">{item.degree}</h4>
              <p className="text-base text-gray-700 dark:text-zinc-300 font-medium mt-1">{item.institution}</p>
              <p className="text-sm text-gray-500 dark:text-zinc-500 mt-1 font-mono">{item.details}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>

      {/* Certifications */}
      <div className="pt-8">
         <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 flex items-center mb-6">
           <BookOpen className="h-5 w-5 mr-3 text-orange-500" /> Certifications
        </h3>
        <ul className="space-y-4">
          {certifications.map((cert, index) => (
            <AnimatedSection key={index} delay={index * 100}>
              <li className="flex items-start group">
                 <div className="mr-3 mt-1.5 p-1 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 group-hover:scale-110 transition-transform">
                    <Terminal className="h-3 w-3" />
                 </div>
                 <span className="text-gray-600 dark:text-zinc-400 group-hover:text-gray-900 dark:group-hover:text-zinc-200 transition-colors">
                   {cert}
                 </span>
              </li>
            </AnimatedSection>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

// --- Main App Component ---

const App = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const heroTitle = DATA.title || "Developer";

  useEffect(() => {
    document.body.classList.toggle('dark', isDarkMode);
    document.body.classList.remove('bg-orange-50', 'bg-black');
    document.body.classList.add(isDarkMode ? 'bg-black' : 'bg-orange-50');
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(prev => !prev);
  

  return (
    <div className={`min-h-screen font-sans selection:bg-orange-300 selection:text-orange-900 ${isDarkMode ? 'dark' : ''}`}>
      <div className="relative min-h-screen text-gray-900 dark:text-gray-50 transition-colors duration-500">
        
        <BackgroundEffects isDarkMode={isDarkMode} />

        {/* --- Sticky Top Navbar (Main Navigation) --- */}
        <nav className="sticky top-0 z-50 w-full border-b border-orange-200/50 dark:border-zinc-800 bg-orange-50/90 dark:bg-black/80 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-screen-xl items-center justify-between px-6 md:px-12 lg:px-24">
            <div className="text-xl font-bold tracking-tight flex items-center gap-2">
               <span className="text-orange-600 dark:text-orange-500">MS</span>
               <span className="hidden sm:inline text-sm font-normal text-gray-500 dark:text-zinc-400">| Portfolio</span>
            </div>
            <div className="flex items-center gap-6">
               {/* Desktop Scroll Links (Experience, Projects, Skills) */}
               <div className="hidden lg:flex gap-6">
                 {DATA.sections.map(section => (
                    <a
                        key={section.id}
                        href={`#${section.id}`}
                        className="text-sm font-medium text-gray-600 dark:text-zinc-400 hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
                        onClick={(e) => { e.preventDefault(); document.getElementById(section.id).scrollIntoView({ behavior: 'smooth' }); }}
                    >
                        {section.title}
                    </a>
                 ))}
               </div>
              <a
                href={DATA.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-zinc-400 hover:text-orange-600 dark:hover:text-orange-400 transition-colors group"
              >
                <Github className="h-5 w-5 group-hover:animate-bounce" />
                <span className="hidden sm:inline">GitHub</span>
              </a>
              <a
                href={`mailto:${DATA.email}`}
                className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-zinc-400 hover:text-orange-600 dark:hover:text-orange-400 transition-colors group"
              >
                <Mail className="h-5 w-5 group-hover:animate-wiggle" />
                <span className="hidden sm:inline">Contact</span>
              </a>
              {/* Theme Toggle in Navbar */}
              <button
                  onClick={toggleDarkMode}
                  className="p-2 rounded-full bg-gray-200 dark:bg-zinc-800 text-gray-600 dark:text-orange-400 hover:bg-orange-100 dark:hover:bg-zinc-700 hover:text-orange-600 transition-all shadow-sm"
                  aria-label="Toggle Dark/Light Mode"
                >
                  {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </nav>

        <div className="mx-auto min-h-screen max-w-screen-lg px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-12 relative z-10">
          
          {/* --- Hero Section (Top of Content) --- */}
          <header className="mb-16 pt-12">
            <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl text-gray-900 dark:text-white mb-2">
              {DATA.name}
            </h1>
            <h2 className="mt-1 text-2xl font-medium tracking-tight text-orange-600 dark:text-orange-500">
              {heroTitle}
            </h2>
            <p className="mt-6 max-w-2xl leading-7 text-gray-600 dark:text-zinc-400">
              {DATA.bioSummary}
            </p>
            {/* Socials below Bio */}
            <div className="mt-8 flex items-center space-x-6">
                <SocialLink href={DATA.github} Icon={Github} />
                <SocialLink href={DATA.linkedin} Icon={Linkedin} />
                <SocialLink href={`mailto:${DATA.email}`} Icon={Mail} />
            </div>
          </header>

          {/* --- Main Content (Sections) --- */}
          <main>
            <ExperienceSection experience={DATA.experience} />
            <ProjectsSection projects={DATA.projects} />
            <SkillsSection skills={DATA.skills} />
            <EducationSection education={DATA.education} certifications={DATA.certifications} />
          </main>

          <footer className="mt-24 border-t border-gray-200 dark:border-zinc-800 pt-8 text-center text-sm text-gray-500 dark:text-zinc-500">
            <p>
              Designed with <span className="text-orange-500">Copper & Code</span>. Built with React & Tailwind CSS.
            </p>
          </footer>
        </div>
      </div>
      
      {/* Mobile Sticky Navigation (Same as before) */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-black/90 border-t border-gray-200 dark:border-zinc-800 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] z-50 backdrop-blur-md pb-safe">
        <div className="flex justify-around items-center h-16">
          <a href="#experience" className="flex flex-col items-center text-xs font-medium text-gray-500 dark:text-zinc-400 hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
            <Briefcase className="h-5 w-5 mb-1" />
            <span>Exp</span>
          </a>
          <a href="#projects" className="flex flex-col items-center text-xs font-medium text-gray-500 dark:text-zinc-400 hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
            <Zap className="h-5 w-5 mb-1" />
            <span>Work</span>
          </a>
          <a href="#skills" className="flex flex-col items-center text-xs font-medium text-gray-500 dark:text-zinc-400 hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
            <Code className="h-5 w-5 mb-1" />
            <span>Skills</span>
          </a>
          <a href="#education" className="flex flex-col items-center text-xs font-medium text-gray-500 dark:text-zinc-400 hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
            <GraduationCap className="h-5 w-5 mb-1" />
            <span>Edu</span>
          </a>
        </div>
      </nav>
      
      {/* Global Styles for animations (Unchanged) */}
      <style>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.15; transform: scale(1); }
          50% { opacity: 0.25; transform: scale(1.05); }
        }
        @keyframes pulse-slower {
          0%, 100% { opacity: 0.1; transform: scale(1); }
          50% { opacity: 0.2; transform: scale(1.1); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 8s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        .animate-pulse-slower {
          animation: pulse-slower 12s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        .pb-safe {
          padding-bottom: env(safe-area-inset-bottom);
        }
      `}</style>
    </div>
  );
};

export default App;