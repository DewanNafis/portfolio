import React, { useEffect, useRef } from 'react';
import { Code, Database, Globe, Smartphone } from 'lucide-react';

const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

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

  const skills = [
    { name: 'Frontend Development', icon: Code, level: 95 },
    { name: 'Backend Development', icon: Database, level: 88 },
    { name: 'Web Applications', icon: Globe, level: 92 },
    { name: 'Mobile Development', icon: Smartphone, level: 78 },
  ];

  return (
    <section ref={sectionRef} id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Passionate developer with a love for creating meaningful digital experiences
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Photo and Bio */}
          <div className="scroll-reveal">
            <div className="relative">
              <div className="w-80 h-80 mx-auto lg:mx-0 rounded-full overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-purple-500 rounded-full opacity-20 animate-pulse" />
            </div>
            
            <div className="mt-8 space-y-4">
              <h3 className="text-2xl font-bold text-gray-900">
                Creative Problem Solver
              </h3>
              <p className="text-gray-600 leading-relaxed">
                With over 5 years of experience in full-stack development, I specialize in creating 
                scalable web applications using modern technologies. I'm passionate about clean code, 
                user experience, and continuous learning.
              </p>
              <p className="text-gray-600 leading-relaxed">
                When I'm not coding, you can find me exploring new technologies, contributing to 
                open-source projects, or sharing knowledge with the developer community.
              </p>
            </div>
          </div>

          {/* Skills */}
          <div className="scroll-reveal">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Technical Skills
            </h3>
            <div className="space-y-6">
              {skills.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <div key={index} className="relative">
                    <div className="flex items-center mb-2">
                      <Icon size={24} className="text-purple-600 mr-3" />
                      <span className="text-gray-900 font-semibold flex-1">
                        {skill.name}
                      </span>
                      <span className="text-purple-600 font-bold">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-purple-600 to-blue-600 h-3 rounded-full 
                                 transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 p-6 glass-dark rounded-2xl">
              <h4 className="text-lg font-semibold text-gray-900 mb-3">
                Technologies I Work With
              </h4>
              <div className="flex flex-wrap gap-3">
                {['React', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'AWS', 'Docker', 'GraphQL'].map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-white/80 text-gray-800 rounded-full text-sm font-medium 
                             hover:bg-white transition-colors duration-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;