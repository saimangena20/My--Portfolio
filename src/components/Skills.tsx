import { Code2, Wrench, Brain, Server, LayoutGrid as Layout } from 'lucide-react';

function Skills() {
  const skillCategories = [
    {
      title: 'AI/ML Technologies',
      icon: Brain,
      gradient: 'from-purple-500 to-pink-600',
      skills: [
        { name: 'Artificial Intelligence', color: 'text-emerald-400', bg: 'bg-emerald-500/20', border: 'border-emerald-500/30' },
        { name: 'Machine Learning', color: 'text-pink-400', bg: 'bg-pink-500/20', border: 'border-pink-500/30' },
        { name: 'Generative AI', color: 'text-purple-400', bg: 'bg-purple-500/20', border: 'border-purple-500/30' },
        { name: 'Ai Agents', color: 'text-yellow-400', bg: 'bg-yellow-500/20', border: 'border-yellow-500/30' },
        { name: 'LLMs', color: 'text-purple-400', bg: 'bg-purple-500/20', border: 'border-purple-500/30' },
        { name: 'NLP', color: 'text-pink-400', bg: 'bg-pink-500/20', border: 'border-pink-500/30' },
        { name: 'Deep Learning', color: 'text-blue-400', bg: 'bg-blue-500/20', border: 'border-blue-500/30' }
      ]
    },
    {
      title: 'Frontend Development',
      icon: Layout,
      gradient: 'from-cyan-500 to-blue-600',
      skills: [
        { name: 'HTML', color: 'text-orange-400', bg: 'bg-orange-500/20', border: 'border-orange-500/30' },
        { name: 'CSS', color: 'text-blue-400', bg: 'bg-blue-500/20', border: 'border-blue-500/30' },
        { name: 'JavaScript', color: 'text-yellow-400', bg: 'bg-yellow-500/20', border: 'border-yellow-500/30' },
        { name: 'React', color: 'text-cyan-400', bg: 'bg-cyan-500/20', border: 'border-cyan-500/30' },
        { name: 'Bootstrap', color: 'text-purple-400', bg: 'bg-purple-500/20', border: 'border-purple-500/30' }
      ]
    },
    {
      title: 'Backend Development & Databases',
      icon: Server,
      gradient: 'from-green-500 to-emerald-600',
      skills: [
        { name: 'Python', color: 'text-blue-400', bg: 'bg-blue-500/20', border: 'border-blue-500/30' },
        { name: 'Flask Framework', color: 'text-emerald-400', bg: 'bg-emerald-500/20', border: 'border-emerald-500/30' },
        { name: 'Node.js', color: 'text-pink-400', bg: 'bg-pink-500/20', border: 'border-pink-500/30' },
        { name: 'MySQL', color: 'text-orange-400', bg: 'bg-orange-500/20', border: 'border-orange-500/30' },
        { name: 'MongoDB', color: 'text-green-400', bg: 'bg-green-500/20', border: 'border-green-500/30' }
      ]
    },
    {
      title: 'Ai Tools',
      icon: Brain,
      gradient: 'from-blue-500 to-indigo-600',
      skills: [
        { name: 'ChatGPT', color: 'text-orange-400', bg: 'bg-orange-500/20', border: 'border-orange-500/30' },
        { name: 'Claude', color: 'text-green-400', bg: 'bg-green-500/20', border: 'border-green-500/30' },
        { name: 'Antigravity', color: 'text-pink-400', bg: 'bg-pink-500/20', border: 'border-pink-500/30' },
        { name: 'Google Gemini', color: 'text-yellow-400', bg: 'bg-yellow-500/20', border: 'border-yellow-500/30' },
        { name: 'LangChain', color: 'text-purple-400', bg: 'bg-purple-500/20', border: 'border-purple-500/30' },
        { name: 'Ollama', color: 'text-green-400', bg: 'bg-green-500/20', border: 'border-green-500/30' }
      ]
    },
    {
      title: 'Cloud Tools & IDEs',
      icon: Wrench,
      gradient: 'from-amber-500 to-orange-600',
      skills: [
        { name: 'Git', color: 'text-blue-400', bg: 'bg-blue-500/20', border: 'border-blue-500/30' },
        { name: 'GitHub', color: 'text-yellow-400', bg: 'bg-yellow-500/20', border: 'border-yellow-500/30' },
        { name: 'Docker', color: 'text-blue-400', bg: 'bg-blue-500/20', border: 'border-blue-500/30' },
        { name: 'Vercel', color: 'text-yellow-400', bg: 'bg-yellow-500/20', border: 'border-yellow-500/30' },
        { name: 'Visual Studio Code', color: 'text-pink-400', bg: 'bg-pink-500/20', border: 'border-pink-500/30' },
        { name: 'PyCharm', color: 'text-green-400', bg: 'bg-green-500/20', border: 'border-green-500/30' },
        { name: 'TensorFlow', color: 'text-orange-400', bg: 'bg-orange-500/20', border: 'border-orange-500/30' },
        { name: 'PyTorch', color: 'text-red-400', bg: 'bg-red-500/20', border: 'border-red-500/30' }

      ]
    },
    {
      title: 'Programming Languages',
      icon: Code2,
      gradient: 'from-pink-500 to-rose-600',
      skills: [
        { name: 'C', color: 'text-blue-400', bg: 'bg-blue-500/20', border: 'border-blue-500/30' },
        { name: 'Python', color: 'text-pink-400', bg: 'bg-pink-500/20', border: 'border-pink-500/30' },
        { name: 'C#', color: 'text-green-400', bg: 'bg-green-500/20', border: 'border-green-500/30' },
        { name: 'Java', color: 'text-yellow-400', bg: 'bg-yellow-500/20', border: 'border-yellow-500/30' }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-600 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            A comprehensive toolkit of technologies and frameworks I use to build innovative solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="group p-8 bg-gradient-to-br from-white/5 to-white/0 rounded-2xl border border-cyan-500/20 hover:border-cyan-500/50 backdrop-blur-sm hover:shadow-2xl hover:shadow-cyan-500/20 transform hover:-translate-y-2 transition-all duration-300 animate-fade-in"
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${category.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                <category.icon className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-6">{category.title}</h3>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className={`px-4 py-2 ${skill.bg} ${skill.color} border ${skill.border} rounded-lg text-sm font-medium hover:scale-105 transform transition-all duration-200 cursor-default backdrop-blur-sm`}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 rounded-2xl border border-cyan-500/30 backdrop-blur-sm animate-fade-in">
          <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
            <Wrench className="w-7 h-7 text-cyan-400" />
            Soft Skills
          </h3>
          <div className="flex flex-wrap gap-3">
            {[
              'Initiative',
              'Self Motivated',
              'Active Listening',
              'Team Collaboration',
              'Time Management',
              'Adaptability',
              'Communication'
            ].map((skill, index) => (
              <span
                key={index}
                className="px-5 py-2.5 bg-white/5 text-cyan-400 border border-cyan-500/30 rounded-lg font-medium hover:bg-cyan-500/20 hover:scale-105 transform transition-all duration-200 cursor-default backdrop-blur-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-12 p-8 bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-blue-500/10 rounded-2xl border border-pink-500/30 backdrop-blur-sm animate-fade-in">
          <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
            <span className="text-3xl">🌐</span>
            Languages
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <div>
                <p className="text-white font-semibold">Telugu</p>
                <p className="text-gray-400 text-sm">Native</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div>
                <p className="text-white font-semibold">English</p>
                <p className="text-gray-400 text-sm">Fluent</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
