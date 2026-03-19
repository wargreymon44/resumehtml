import { ExternalLink, Github } from 'lucide-react';

export function Projects() {
  const projects = [
    {
      name: "E-Commerce Platform",
      description: "Full-stack e-commerce application with real-time inventory management, payment processing, and admin dashboard.",
      techStack: ["React", "Node.js", "PostgreSQL", "Stripe", "AWS"],
      role: "Full Stack Developer",
      problem: "Local retailers needed an affordable, scalable online presence with integrated payment and inventory systems.",
      result: "Increased online sales by 150% in first quarter. Reduced inventory errors by 80% through automated tracking.",
      github: "https://github.com/yourusername/ecommerce-platform",
      demo: "https://demo-ecommerce.example.com"
    },
    {
      name: "Task Management System",
      description: "Collaborative project management tool with real-time updates, team analytics, and customizable workflows.",
      techStack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
      role: "Lead Developer",
      problem: "Teams struggled with fragmented communication and lack of visibility into project progress across departments.",
      result: "Improved team productivity by 40%. Adopted by 5 departments with 200+ active users within 3 months.",
      github: "https://github.com/yourusername/task-manager",
      demo: "https://demo-taskmanager.example.com"
    },
    {
      name: "Real-Time Analytics Dashboard",
      description: "Data visualization platform for monitoring business KPIs with customizable widgets and automated reporting.",
      techStack: ["React", "D3.js", "Express", "MongoDB", "WebSocket"],
      role: "Frontend Developer",
      problem: "Executives needed instant access to business metrics without waiting for weekly reports or manual data compilation.",
      result: "Reduced reporting time from 2 days to real-time. Enabled data-driven decisions that improved response time by 60%.",
      github: "https://github.com/yourusername/analytics-dashboard",
      demo: null
    },
    {
      name: "Learning Management Platform",
      description: "Educational platform with video courses, interactive quizzes, progress tracking, and certificate generation.",
      techStack: ["React", "Django", "PostgreSQL", "Redis", "AWS S3"],
      role: "Full Stack Developer",
      problem: "Educational institution needed scalable platform to deliver online courses to 10,000+ students simultaneously.",
      result: "Successfully handled 12,000 concurrent users. Achieved 95% student satisfaction rate and 85% course completion.",
      github: "https://github.com/yourusername/learning-platform",
      demo: "https://demo-learning.example.com"
    }
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl mb-4 text-center">Projects</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          A selection of projects demonstrating practical problem-solving, technical expertise, and measurable impact.
        </p>
        
        <div className="space-y-8">
          {projects.map((project, index) => (
            <div 
              key={project.name}
              className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow"
            >
              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                <div className="flex-1">
                  {/* Project Header */}
                  <div className="mb-4">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3 className="text-2xl">
                        {project.name}
                      </h3>
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm whitespace-nowrap">
                        {project.role}
                      </span>
                    </div>
                    <p className="text-gray-700 text-lg">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Stack */}
                  <div className="mb-4">
                    <h4 className="text-sm text-gray-500 mb-2">Tech Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span 
                          key={tech}
                          className="px-3 py-1 bg-gray-900 text-white rounded text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Problem & Result */}
                  <div className="space-y-3 mb-6">
                    <div>
                      <h4 className="text-sm text-gray-500 mb-1">Problem</h4>
                      <p className="text-gray-700">{project.problem}</p>
                    </div>
                    <div>
                      <h4 className="text-sm text-gray-500 mb-1">Result & Impact</h4>
                      <p className="text-gray-700">{project.result}</p>
                    </div>
                  </div>

                  {/* Links */}
                  <div className="flex flex-wrap gap-3">
                    <a 
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 border-2 border-gray-900 text-gray-900 rounded-lg hover:bg-gray-900 hover:text-white transition-colors"
                    >
                      <Github size={18} />
                      View Code
                    </a>
                    {project.demo && (
                      <a 
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <ExternalLink size={18} />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
