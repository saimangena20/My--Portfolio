import { Briefcase, Calendar, MapPin, Award } from 'lucide-react';

function Experience() {
  const experiences = [
    {
      title: 'Product Development Intern',
      company: ' National Institute of Technology Andhra Pradesh',
      period: 'December 2025 - March 2026',
      location: 'Hybrid',
      description: 'Built and developed an intelligent AI-based tutoring platform that delivers personalized learning experiences using advanced AI techniques, including LLMs, agentic reasoning, and deep research capabilities.',
      achievements: [
        'Integrated Large Language Models (LLMs) for real-time doubt solving and explanations',
        'Developed a Deep Research Engine with credibility scoring and citation-based responses',
        'Implemented Agentic AI framework (ReAct + Tree-of-Thoughts) for step-by-step reasoning',
        'Built course-specific fine-tuned Small Language Models (SLMs) for accurate subject understanding',
        'Designed an interactive AI tutor capable of personalized and adaptive learning',
        'Worked on full-stack integration combining AI models with web interface',
      ],
      certificateUrl: 'MSV Durga.pdf',
      gradient: 'from-purple-500 to-pink-600',
      borderColor: 'border-purple-500/30'
    },
    {
      title: 'Python Full Stack Developer Intern',
      company: 'National Institute of Technology Tiruchirappalli',
      period: 'May 2025 – July 2025',
      location: 'Remote',
      description: 'Built and completed a Python Full Stack Development internship at NIT Tiruchirappalli, gaining hands-on experience in developing scalable web applications and integrating backend and frontend technologies.',
      achievements: [
        'Developed full-stack web applications using Python, HTML, CSS, and JavaScript',
        'Worked on backend development, APIs, and database integration',
        'Gained practical experience in building responsive and user-friendly interfaces',
        'Strengthened understanding of software development lifecycle and deployment',
      ],
      certificateUrl: 'Python Full Stack NIT Internship Certificate.pdf',
      gradient: 'from-purple-500 to-pink-600',
      borderColor: 'border-purple-500/30'
    },
    
    {
      title: 'AIML Engineer Intern',
      company: 'Alpixn Technologies Pvt. Ltd',
      period: 'April 2025 - June 2025',
      location: 'Remote',
      description: 'Built and integrated AI models for AutoMark AI\'s Content Generator, focusing on intelligent content creation using machine learning.',
      achievements: [
        'Integrated ML models into digital marketing platform',
        'Contributed to chatbot development and NLP analysis',
        'Worked on AutoMarkAI - 24x7 AI Digital Marketing Assistant'
      ],
      // Add a certificate URL for this experience (leave empty or remove if not applicable)
      gradient: 'from-purple-500 to-pink-600',
      borderColor: 'border-purple-500/30'
    },
    {
      title: 'Generative AI Intern',
      company: 'Aimers Society',
      period: 'May 2025 - July 2025',
      location: 'Remote',
      description: 'Designed Sign-in, Sudoku, and Sales Dashboards for enhanced user interaction, while actively exploring AI agents and their real-world applications.',
      achievements: [
        'Developed interactive MYLLMBOT Telegram bot',
        'Explored AI agents and real-world applications',
        'Created multiple dashboards for enhanced UX'
      ],
      certificateUrl: 'AIMERS GenAi internship certificate 25.pdf',
      gradient: 'from-cyan-500 to-blue-600',
      borderColor: 'border-cyan-500/30'
    },
    {
      title: 'AI Intern',
      company: 'Aimers Society',
      period: 'May 2024 - July 2024',
      location: 'Remote',
      description: 'Built a drone detection system using YOLOv11n and developed a Talking Parrot project with AI-driven responses.',
      achievements: [
        'Developed drone detection system with YOLOv11n',
        'Created Talking Parrot AI assistant',
        'Implemented real-time AI-driven response systems'
      ],
      certificateUrl: 'Aimers Ai Internship.jpeg',
      gradient: 'from-blue-500 to-indigo-600',
      borderColor: 'border-blue-500/30'
    }
  ];

  const certifications = [
    {
  title: 'Research Paper – ICCAIS 2026',
  issuer: 'International Conference on Cyber and AI Security at MITS',
  description: 'Paper accepted for conference presentation and journal publication, highlighting AI-based research with verified originality.',
  icon: '📄',
  color: 'text-blue-400',
  bg: 'bg-blue-500/10',
  border: 'border-blue-500/30',
  certificateUrl: '/Research%20paper.pdf'
},
    
    {
      title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
      issuer: 'Oracle',
      description: 'Gained foundational knowledge of AI concepts, machine learning, generative AI, and Oracle Cloud Infrastructure (OCI) AI services, including model deployment and responsible AI practices.',
      icon: '🎓',
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10',
      border: 'border-cyan-500/30',
      certificateUrl: 'OracleAiFoundations.pdf'
    },
    {
      title: 'Google\'s Generative AI for Educators',
      issuer: 'Google',
      description: 'Gained practical experience using tools like Gemini and ChatGPT for lesson planning, prompt writing, and creating personalized educational content.',
      icon: '🤖',
      color: 'text-green-400',
      bg: 'bg-green-500/10',
      border: 'border-green-500/30',
      certificateUrl: 'Google GCP certificate.pdf'
    },
    {
      title: 'Cisco Python',
      issuer: 'Cisco',
      description: 'Completed Introduction to Programming Using Python course, gaining foundational knowledge in Python syntax, data types, and control structures.',
      icon: '🐍',
      color: 'text-yellow-400',
      bg: 'bg-yellow-500/10',
      border: 'border-yellow-500/30',
      certificateUrl: 'Cisco python essentials1.pdf'
    },
    {
      title: 'Python for Data Science',
      issuer: 'Nptel',
      description: 'Completed Python for Data Science course, gaining skills in Python programming, data manipulation, and analysis using libraries like Pandas and NumPy.',
      icon: '🐍',
      color: 'text-purple-400',
      bg: 'bg-purple-500/10',
      border: 'border-purple-500/30',
      certificateUrl: 'Nptel Python for Data Science.pdf'
    },
     {
      title: 'Cambridge English Interchange Level – 3',
      issuer: 'Cambridge University Press & Assessment',
      description: 'Proficient in English communication with strong foundation. Skilled in public speaking, professional email writing, and active listening.',
      icon: '🎓',
      color: 'text-blue-400',
      bg: 'bg-blue-500/10',
      border: 'border-blue-500/30',
      certificateUrl: 'Cambridge certificate.png'
    }
  ];

  return (
    <section id="experience" className="py-20 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Experience & <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Certifications</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-600 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Professional journey and recognized achievements in AI/ML and software development
          </p>
        </div>

        <div className="mb-16">
          <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
            <Briefcase className="w-8 h-8 text-cyan-400" />
            Internship Experience
          </h3>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`group p-8 bg-gradient-to-br from-white/5 to-white/0 rounded-2xl border ${exp.borderColor} hover:border-cyan-500 backdrop-blur-sm hover:shadow-2xl hover:shadow-cyan-500/20 transform hover:-translate-y-1 transition-all duration-300 animate-fade-in`}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-12 h-12 bg-gradient-to-br ${exp.gradient} rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                        <Briefcase className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="text-2xl font-bold text-white">{exp.title}</h4>
                        <p className="text-cyan-400 font-semibold">{exp.company}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 mt-4 text-gray-400">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{exp.location}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-gray-300 mb-4 leading-relaxed">{exp.description}</p>

                <div className="space-y-2">
                  <p className="text-white font-semibold mb-3">Key Achievements:</p>
                  {exp.achievements.map((achievement, achIndex) => (
                    <div key={achIndex} className="flex items-start gap-3">
                      <span className="text-cyan-400 mt-1">▹</span>
                      <p className="text-gray-300">{achievement}</p>
                    </div>
                  ))}
                </div>
                {exp.certificateUrl && (
                  <div className="mt-4">
                    <a
                      href={exp.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-200"
                    >
                      <Award className="w-4 h-4" />
                      View Certificate
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
            <Award className="w-8 h-8 text-cyan-400" />
            Certifications
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className={`group p-6 ${cert.bg} rounded-2xl border ${cert.border} backdrop-blur-sm hover:shadow-2xl hover:shadow-cyan-500/20 transform hover:-translate-y-2 transition-all duration-300 animate-fade-in`}
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {cert.icon}
                </div>
                <h4 className={`text-xl font-bold ${cert.color} mb-2`}>{cert.title}</h4>
                <p className="text-gray-400 text-sm font-semibold mb-3">{cert.issuer}</p>
                <p className="text-gray-300 text-sm leading-relaxed">{cert.description}</p>
                {cert.certificateUrl && (
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-200"
                  >
                    <Award className="w-4 h-4" />
                    View Certificate
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
