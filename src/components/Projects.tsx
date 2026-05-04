import { ExternalLink, Github, Sparkles, Shield, Brain, Bot, BookAIcon } from 'lucide-react';

function Projects() {
  const projects = [
    {
      title: 'iMentor – AI-Powered Intelligent Tutoring System',
      description: 'Worked on an AI-powered intelligent tutoring system, focusing on integrating Ai models into a digital learning platform. Contributed to chatbot development, content personalization, using Python rag and AI APIs.',
      tech: ['MERN', 'AI/ML', 'Ollama', 'Docker', 'API Integration'],
      icon: Bot,
      gradient: 'from-purple-500 to-pink-600',
      borderColor: 'border-purple-500/30',
      githubUrl: 'https://github.com/saimangena20/iMentor-AI-',
      liveUrl: ''
    },
     {
      title: 'Predictive Maintenance for Machine Failure',
      description: 'Developed a predictive maintenance system using machine learning to anticipate and prevent machine failures, reducing downtime and maintenance costs.',
      tech: ['Python', 'scikit-learn', 'Pandas', 'NumPy', 'Matplotlib'],
      icon: Brain,
      gradient: 'from-cyan-500 to-blue-600',
      borderColor: 'border-cyan-500/30',
      githubUrl: 'https://github.com/saimangena20/Predictive-maintenance-for-machine-Failure',
      liveUrl: ''
    },
    {
      title: 'AttendAI – Smart Face Recognition System',
      description: 'Developed an intelligent attendance system using advanced face recognition technology. Built with computer vision and deep learning to automatically track and record attendance in real-time.',
      tech: ['Python', 'Face Recognition', 'CSV', 'Deep Face', 'OpenCV'],
      icon: BookAIcon,
      gradient: 'from-indigo-500 to-purple-600',
      borderColor: 'border-indigo-500/30',
      githubUrl: 'https://github.com/saimangena20/AttendAI-Smart-Face-Recognition-System',
      liveUrl: ''
    },
    {
      title: 'Binary Classification Web App with Python Streamlit',
      description: 'Built an interactive web application for binary classification using Python and Streamlit. Deployed machine learning models with an intuitive user interface for real-time predictions and data visualization.',
      tech: ['Python', 'Streamlit', 'Machine Learning', 'scikit-learn', 'Data Visualization'],
      icon: Brain,
      gradient: 'from-blue-500 to-cyan-600',
      borderColor: 'border-blue-500/30',
      githubUrl: 'https://github.com/saimangena20/Binary-Classification-Web-App-with-Python-Streamlit',
      liveUrl: ''
    },
    {
      title: 'Password Generator',
      description: 'Created a password generator web app with customizable options like length, uppercase letters, numbers, and symbols. Built using HTML, CSS, and JavaScript for an interactive user experience.',
      tech: ['HTML', 'CSS', 'JavaScript', 'Web Development'],
      icon: Shield,
      gradient: 'from-green-500 to-emerald-600',
      borderColor: 'border-green-500/30',
      githubUrl: 'https://github.com/saimangena20/password-generater-app',
      liveUrl: ''
    },
    {
      title: 'Sudoku Puzzle Generator',
      description: 'Created a Sudoku puzzle generator web app with customizable difficulty levels and solution validation. Built using HTML, CSS, and JavaScript for an interactive user experience.',
      tech: ['HTML', 'CSS', 'JavaScript', 'Web Development'],
      icon: Shield,
      gradient: 'from-green-500 to-emerald-600',
      borderColor: 'border-green-500/30',
      githubUrl: 'https://github.com/saimangena20/Sudoko-Puzzle-Generator',
      liveUrl: ''
    },
    {
      title: 'AutoMarkAI – 24x7 AI Digital Marketing Assistant',
      description: 'Worked as an AI/ML Engineer Intern, focusing on integrating machine learning models into a digital marketing assistant platform. Contributed to chatbot development, content automation, and NLP-based analysis using Python and AI APIs.',
      tech: ['Python', 'AI/ML', 'NLP', 'Chatbot', 'API Integration'],
      icon: Brain,
      gradient: 'from-purple-500 to-pink-600',
      borderColor: 'border-purple-500/30',
      liveUrl: ''
    },
    {
      title: 'Object Detection in Traffic Vehicles',
      description: 'Developed an AI-powered model using Python and YOLO to detect and track vehicles in traffic, improving road safety monitoring systems.',
      tech: ['Python', 'YOLO', 'Computer Vision', 'Object Detection'],
      icon: Sparkles,
      gradient: 'from-blue-500 to-indigo-600',
      borderColor: 'border-blue-500/30',
      liveUrl: ''
    }
  ];

  return (
    <section id="projects" className="py-20 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-600 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Showcasing innovative solutions combining AI/ML, web development, and creative problem-solving
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group p-8 bg-gradient-to-br from-white/5 to-white/0 rounded-2xl border ${project.borderColor} hover:border-cyan-500 backdrop-blur-sm hover:shadow-2xl hover:shadow-cyan-500/20 transform hover:-translate-y-2 transition-all duration-300 animate-fade-in`}
            >
              <div className="flex items-start justify-between mb-6">
                <div className={`w-14 h-14 bg-gradient-to-br ${project.gradient} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                  <project.icon className="w-7 h-7 text-white" />
                </div>
                <div className="flex gap-2">
                  <a
                    href={project.githubUrl || 'https://github.com/saimangena20'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-white/5 text-gray-400 rounded-lg border border-gray-500/30 hover:bg-white/10 hover:text-cyan-400 hover:border-cyan-500/50 transition-all duration-200"
                    aria-label={`${project.title} GitHub repository`}
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Open live preview for ${project.title}`}
                      aria-label={`Open live preview for ${project.title}`}
                      className="p-2 bg-white/5 text-gray-400 rounded-lg border border-gray-500/30 hover:bg-white/10 hover:text-cyan-400 hover:border-cyan-500/50 transition-all duration-200"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">
                {project.title}
              </h3>

              <p className="text-gray-300 leading-relaxed mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-3 py-1.5 bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-lg text-sm font-medium hover:bg-cyan-500/20 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center p-12 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 rounded-2xl border border-cyan-500/30 backdrop-blur-sm animate-fade-in">
          <Sparkles className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
          <h3 className="text-3xl font-bold text-white mb-4">More Projects are There!</h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            I'm constantly working on innovative projects that push the boundaries of AI and web development.
            Stay tuned for more exciting updates!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://github.com/saimangena20"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold hover:shadow-2xl hover:shadow-cyan-500/50 transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-2"
            >
              <Github className="w-5 h-5" />
              View All on GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
