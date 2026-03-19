import { Github, Linkedin, Mail, FileText } from 'lucide-react';
import profileImage from 'figma:asset/851880c435fe689b6fb58e44fb47e222b4e658e0.png';

export function Hero() {
  return (
    <section className="min-h-[90vh] flex items-center justify-center px-6 py-20">
      <div className="max-w-5xl w-full">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Profile Image */}
          <div className="flex-shrink-0">
            <img 
              src={profileImage} 
              alt="Profile" 
              className="w-48 h-48 md:w-56 md:h-56 rounded-full object-cover shadow-lg"
            />
          </div>

          {/* Text Content */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-5xl md:text-6xl mb-4">
              Phanupong Kitrubngrueangmanee
            </h1>
            <h2 className="text-2xl md:text-3xl text-gray-600 mb-6">
              Full Stack Developer
            </h2>
            <p className="text-lg text-gray-700 mb-8 max-w-2xl">
              Passionate developer with expertise in building scalable web applications. 
              Focused on creating efficient, user-centric solutions using modern technologies 
              and best practices.
            </p>

            {/* CTA Links */}
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <a 
                href="https://github.com/yourusername" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
              >
                <Github size={20} />
                GitHub
              </a>
              <a 
                href="https://linkedin.com/in/yourprofile" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Linkedin size={20} />
                LinkedIn
              </a>
              <a 
                href="#contact"
                className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Mail size={20} />
                Contact
              </a>
              <a 
                href="/resume.pdf" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 border-2 border-gray-900 text-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <FileText size={20} />
                Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
