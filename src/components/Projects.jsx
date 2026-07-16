import React from 'react';
import { ExternalLink, Github, Loader } from 'lucide-react';

const Projects = () => {
  const successfulProjects = [];

  const pendingProjects = [
    {
      title: "Lumaronexius Project",
      description: "A comprehensive digital solution emphasizing performance, secure data handling, and an intuitive user interface. (Hosted)",
      tech: ["React"],
      progress: 99
    },
    {
      title: "Attendapp",
      description: "An application that will be used in making attendance in Universities, replacing manual tracking with a digital solution.",
      tech: ["Django", "React"],
      progress: 40
    },
    {
      title: "Elearning Platform",
      description: "A platform that will support students to learn well and get resources and courses effectively. Owned by Truster labs company ltd.",
      tech: ["Django", "Python", "React"],
      progress: 90
    },
    {
      title: "Sokhub Project",
      description: "An upcoming project currently in the planning and development phase.",
      tech: ["Django"],
      progress: 90
    },
    {
      title: "The School Management of Creshe arche des angle de bugesera",
      description: "A website and system to help students and parents manage children and record everything related to the child.",
      tech: ["React", "Nodejs"],
      progress: 95
    },
    {
      title: "Richtech Printing House",
      description: "A web-based platform that helps advertise company activities and allows customers to book printing services.",
      tech: ["React"],
      progress: 90
    }
  ];

  return (
    <section 
      id="projects" 
      className="py-20 relative bg-fixed bg-center bg-cover"
      style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1515879218367-8466d910aaa4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")' }}
    >
      {/* Dark green overlay to give the coding background a colored tint while keeping text readable */}
      <div className="absolute inset-0 bg-primary-900/30"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">Featured Projects</h2>
          <div className="w-20 h-1 bg-primary-500 rounded-full mx-auto mb-8"></div>
        </div>

        {/* Successful Projects */}
        {successfulProjects.length > 0 && (
          <div className="mb-20">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
              <span className="w-3 h-8 bg-primary-500 rounded-full"></span>
              Successful Projects
            </h3>
            <div className="grid lg:grid-cols-2 gap-8">
              {successfulProjects.map((project, index) => (
                <div key={index} className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 group">
                  <div className="relative h-64 overflow-hidden">
                    <div className="absolute inset-0 bg-primary-900/20 group-hover:bg-transparent transition-colors z-10 duration-300"></div>
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-80 z-0"></div>
                  </div>
                  <div className="p-8 relative z-20 bg-white">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((t, i) => (
                        <span key={i} className="px-3 py-1 bg-primary-50 text-primary-700 text-xs font-semibold rounded-full border border-primary-100">
                          {t}
                        </span>
                      ))}
                    </div>
                    <h4 className="text-2xl font-bold text-gray-900 mb-3">{project.title}</h4>
                    <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
                      {project.description}
                    </p>
                    <div className="flex gap-4">
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-700 hover:text-black font-medium transition-colors">
                        <Github size={20} /> Code
                      </a>
                      <a href={project.demo} className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium transition-colors">
                        <ExternalLink size={20} /> Live Demo
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Pending Projects */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <span className="w-3 h-8 bg-amber-400 rounded-full"></span>
            In Development
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {pendingProjects.map((project, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-amber-400 text-amber-950 text-xs font-bold px-3 py-1 rounded-bl-lg items-center flex gap-1">
                  <Loader size={12} className="animate-spin" /> In Progress
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2 pt-2">{project.title}</h4>
                <p className="text-gray-600 mb-4 max-w-md">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-xs font-medium text-gray-500 bg-white border border-gray-200 px-2 py-1 rounded-md">
                      {t}
                    </span>
                  ))}
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1 font-medium text-gray-500">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div className="bg-amber-400 h-1.5 rounded-full" style={{ width: `${project.progress}%` }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
