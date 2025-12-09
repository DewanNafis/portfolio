import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github, ChevronRight } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  githubUrl: string;
  demoUrl: string;
  featured: boolean;
}

const Projects: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [expandedProject, setExpandedProject] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.scroll-reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const projects: Project[] = [
    {
      id: 1,
      title: "CyberGuard - Cybersecurity Log Analysis Platform",
      description: "Developed a web-based cybersecurity dashboard to monitor, analyze, and manage security logs in real-time. Built interactive dashboard features including log activity monitoring, threat-level charts, top sources visualization, and system health indicators. Designed advanced log search, filtering, and export functionality (CSV) for efficient log management. Integrated real-time threat detection and alerting; AI-powered threat analysis is currently under development. Developed backend APIs using Node.js and Express; SQLite database for users, logs, and threat intelligence. Frontend implemented with React, TypeScript, Tailwind CSS, and Recharts for data visualization.",
      image: "https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=600",
      technologies: ["React", "TypeScript", "Node.js", "Express", "SQLite", "Tailwind CSS", "Recharts"],
      githubUrl: "https://github.com/DewanNafis",
      demoUrl: "#",
      featured: true
    },
    {
      id: 2,
      title: "MealkyWay - Milk Delivery Web App",
      description: "Built a full-stack milk-delivery platform using Node.js, Express, SQLite and a responsive vanilla-JS frontend with secure authentication. Designed RESTful APIs, admin dashboards, CRUD operations and customer order workflows with real-time pricing and validation. Added DB initialization/backup tools and deployment guides, enabling migration to PostgreSQL and hosting on Heroku/Railway/Render. Academic Project for CSE 3100.",
      image: "https://images.pexels.com/photos/248412/pexels-photo-248412.jpeg?auto=compress&cs=tinysrgb&w=600",
      technologies: ["Node.js", "Express", "SQLite", "JavaScript", "HTML/CSS", "REST API"],
      githubUrl: "https://github.com/DewanNafis",
      demoUrl: "#",
      featured: true
    },
    {
      id: 3,
      title: "MyCash - Console-based E-Wallet (C++)",
      description: "Developed a demo e-wallet system with user registration, masked PIN entry, OTP verification, cash-in/cash-out, send money, and bill payments. Implemented per-user transaction history with file-based storage (Members.txt, history.txt) and real-time disk updates. Ensured validation through mobile/PIN checks, balance control, and basic input sanitization. Built using C++ (g++/MinGW) with plain-text I/O. Academic Project for CSE 1204 (OOP).",
      image: "https://images.pexels.com/photos/50987/money-card-business-credit-card-50987.jpeg?auto=compress&cs=tinysrgb&w=600",
      technologies: ["C++", "OOP", "File I/O", "Data Structures"],
      githubUrl: "https://github.com/DewanNafis",
      demoUrl: "#",
      featured: false
    }
  ];

  return (
    <section ref={sectionRef} id="projects" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            A showcase of my recent work and creative solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`scroll-reveal group cursor-pointer ${
                project.featured ? 'md:col-span-2' : ''
              }`}
              style={{ animationDelay: `${index * 200}ms` }}
              onClick={() => setExpandedProject(
                expandedProject === project.id ? null : project.id
              )}
            >
              <div className="glass rounded-2xl overflow-hidden hover:scale-[1.02] transition-all duration-500">
                <div className={`grid ${project.featured ? 'lg:grid-cols-2' : 'grid-cols-1'} gap-0`}>
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-64 lg:h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  </div>
                  
                  <div className="p-6 lg:p-8">
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors">
                      {project.title}
                    </h3>
                    
                    <p className={`text-gray-300 mb-4 leading-relaxed ${
                      expandedProject === project.id ? '' : 'line-clamp-3'
                    }`}>
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex space-x-4">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Github size={20} />
                          <span>Code</span>
                        </a>
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ExternalLink size={20} />
                          <span>Demo</span>
                        </a>
                      </div>
                      
                      <button className="flex items-center space-x-1 text-purple-400 hover:text-purple-300 transition-colors">
                        <span className="text-sm">
                          {expandedProject === project.id ? 'Less' : 'More'}
                        </span>
                        <ChevronRight 
                          size={16} 
                          className={`transform transition-transform ${
                            expandedProject === project.id ? 'rotate-90' : ''
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;