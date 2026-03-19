import { Mail, Linkedin, Github, MapPin } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl mb-6">Get In Touch</h2>
        <p className="text-lg text-gray-700 mb-12 max-w-2xl mx-auto">
          I'm currently open to new opportunities. Whether you have a question or just want to say hi, 
          feel free to reach out!
        </p>
        
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <a 
            href="mailto:your.email@example.com"
            className="flex items-center justify-center gap-3 p-6 bg-white border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:shadow-md transition-all"
          >
            <Mail className="text-blue-600" size={24} />
            <div className="text-left">
              <div className="text-sm text-gray-500">Email</div>
              <div className="text-lg">your.email@example.com</div>
            </div>
          </a>
          
          <a 
            href="https://linkedin.com/in/yourprofile"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 p-6 bg-white border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:shadow-md transition-all"
          >
            <Linkedin className="text-blue-600" size={24} />
            <div className="text-left">
              <div className="text-sm text-gray-500">LinkedIn</div>
              <div className="text-lg">linkedin.com/in/yourprofile</div>
            </div>
          </a>
          
          <a 
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 p-6 bg-white border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:shadow-md transition-all"
          >
            <Github className="text-gray-900" size={24} />
            <div className="text-left">
              <div className="text-sm text-gray-500">GitHub</div>
              <div className="text-lg">github.com/yourusername</div>
            </div>
          </a>
          
          <div className="flex items-center justify-center gap-3 p-6 bg-white border-2 border-gray-200 rounded-xl">
            <MapPin className="text-green-600" size={24} />
            <div className="text-left">
              <div className="text-sm text-gray-500">Location</div>
              <div className="text-lg">City, Country</div>
            </div>
          </div>
        </div>

        <a 
          href="mailto:your.email@example.com"
          className="inline-block px-8 py-4 bg-blue-600 text-white text-lg rounded-lg hover:bg-blue-700 transition-colors"
        >
          Send Message
        </a>
      </div>
    </section>
  );
}
