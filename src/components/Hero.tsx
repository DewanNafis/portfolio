import React from 'react';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-purple-500/20 rounded-full animate-float" />
      <div className="absolute top-40 right-20 w-32 h-32 bg-blue-500/20 rounded-full animate-float-delayed" />
      <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-teal-500/20 rounded-full animate-float" />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-lg sm:text-xl text-purple-300 font-medium animate-fade-in">
                Assalamu Alaikum, I'm
              </p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight">
                Dewan Md. Nafis Iqbal
              </h1>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl gradient-text font-semibold">
                Undergraduate CSE Student at RUET | Cybersecurity & AI Enthusiast
              </h2>
            </div>

            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              I craft beautiful digital experiences with clean code and innovative solutions. 
              Passionate about cybersecurity, artificial intelligence, and creating applications that make a difference.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={scrollToProjects}
                className="px-8 py-4 gradient-bg text-white rounded-full font-semibold 
                         hover:gradient-hover transform hover:scale-105 transition-all duration-300 
                         shadow-lg hover:shadow-xl"
              >
                View My Work
              </button>
              
              <div className="flex space-x-4">
                <a
                  href="https://github.com/DewanNafis"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 glass rounded-full text-white hover:bg-white/20 
                           transition-all duration-300 hover:scale-110"
                >
                  <Github size={24} />
                </a>
                <a
                  href="https://linkedin.com/in/dewannafisiqbal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 glass rounded-full text-white hover:bg-white/20 
                           transition-all duration-300 hover:scale-110"
                >
                  <Linkedin size={24} />
                </a>
                <a
                  href="mailto:dewannafisiqbal@gmail.com"
                  className="p-3 glass rounded-full text-white hover:bg-white/20 
                           transition-all duration-300 hover:scale-110"
                >
                  <Mail size={24} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown size={32} className="text-white/60" />
      </div>
    </section>
  );
};

export default Hero;