import React from 'react';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-2xl font-bold gradient-text">
              Alex Johnson
            </p>
            <p className="text-sm text-gray-400 mt-1">
              Full Stack Developer
            </p>
          </div>
          
          <div className="flex items-center space-x-2 text-sm">
            <span>Made with</span>
            <Heart size={16} className="text-red-400" />
            <span>© 2024 All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;