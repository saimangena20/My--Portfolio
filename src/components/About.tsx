import { Sparkles, Target, Heart, Code, Download, Layers, Cpu } from 'lucide-react';

function About() {
  const handleResumeDownload = () => {
    const link = document.createElement('a');
    link.href = '/Mangena_Sai_Durga_Resume.pdf';
    link.download = 'Sai_Durga_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="about" className="py-20 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="relative group animate-fade-in">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl blur-2xl opacity-5 group-hover:opacity-15 transition-opacity duration-300"></div>
            <div className="relative bg-gradient-to-br from-slate-900/95 to-slate-800/80 rounded-3xl border border-cyan-500/25 backdrop-blur-sm p-6 flex items-center justify-center min-h-[380px] overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.22),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(59,130,246,0.18),transparent_45%)]"></div>

              <div className="relative w-72 h-72 [perspective:1200px]">
                <div className="absolute inset-0 rounded-full border border-cyan-400/40 animate-orbit-slow"></div>
                <div className="absolute inset-5 rounded-full border border-blue-400/35 animate-orbit-reverse"></div>
                <div className="absolute inset-10 rounded-full border border-cyan-300/25 animate-orbit-slow"></div>

                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-56 animate-float-y">
                  <div className="w-full h-full rounded-2xl border border-cyan-300/45 bg-slate-900/80 shadow-2xl shadow-cyan-500/30 [transform:rotateX(18deg)_rotateY(-18deg)] overflow-hidden">
                    <img
                      src="/PersonalProfessionalImage.png"
                      alt="Sai Mangena"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

                <div className="absolute top-8 left-4 w-12 h-12 rounded-xl border border-cyan-300/40 bg-slate-800/75 [transform:rotateX(25deg)_rotateY(20deg)] animate-float-y-delayed flex items-center justify-center">
                  <Layers className="w-5 h-5 text-cyan-200" />
                </div>
                <div className="absolute bottom-8 right-2 w-12 h-12 rounded-xl border border-blue-300/40 bg-slate-800/75 [transform:rotateX(18deg)_rotateY(-24deg)] animate-float-y-delayed flex items-center justify-center">
                  <Cpu className="w-5 h-5 text-blue-200" />
                </div>
              </div>

              <div className="absolute bottom-6 left-0 right-0 text-center">
                <p className="text-cyan-300 text-sm font-semibold tracking-wide">Sai Mangena</p>
                <p className="text-slate-300 text-xs mt-1">AI Full-Stack Developer</p>
              </div>
            </div>
          </div>

          <div className="space-y-6 animate-fade-in delay-300">
            <div className="space-y-4 text-gray-300 leading-relaxed text-sm">
              <p>
                Hello! I'm <span className="text-cyan-400 font-semibold"> MANGENA SAI VENKATA DURGA</span>, a B.Tech Graduate in{' '}
                <span className="text-blue-400 font-semibold">Artificial Intelligence & Machine Learning</span>, passionate about building real-world solutions through technology.
              </p>

              <p>
                With expertise in <span className="text-cyan-400 font-semibold">Python Full Stack Development</span>,{' '}
                <span className="text-blue-400 font-semibold">AI/ML integration</span>, and{' '}
                <span className="text-cyan-400 font-semibold">Frontend Development</span>, I specialize in crafting responsive web solutions and AI-powered projects.
              </p>

              <p>
                I enjoy experimenting with <span className="text-cyan-400 font-semibold">Agentic AI</span>,{' '}
                <span className="text-blue-400 font-semibold">Prompt Engineering</span>, and innovative web technologies, blending logic with creativity.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="group p-4 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-xl border border-cyan-500/30 hover:border-cyan-500 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300">
                <Target className="w-6 h-6 text-cyan-400 mb-2 group-hover:scale-110 transition-transform" />
                <h4 className="text-white font-semibold text-sm mb-1">Goal-Oriented</h4>
                <p className="text-gray-400 text-xs">Delivering impactful solutions</p>
              </div>

              <div className="group p-4 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-xl border border-blue-500/30 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300">
                <Code className="w-6 h-6 text-blue-400 mb-2 group-hover:scale-110 transition-transform" />
                <h4 className="text-white font-semibold text-sm mb-1">Problem Solver</h4>
                <p className="text-gray-400 text-xs">Creative solutions</p>
              </div>

              <div className="group p-4 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-xl border border-cyan-500/30 hover:border-cyan-500 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300">
                <Heart className="w-6 h-6 text-cyan-400 mb-2 group-hover:scale-110 transition-transform" />
                <h4 className="text-white font-semibold text-sm mb-1">Passionate</h4>
                <p className="text-gray-400 text-xs">Love for innovation</p>
              </div>

              <div className="group p-4 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-xl border border-blue-500/30 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300">
                <Sparkles className="w-6 h-6 text-blue-400 mb-2 group-hover:scale-110 transition-transform" />
                <h4 className="text-white font-semibold text-sm mb-1">Vibe Coder</h4>
                <p className="text-gray-400 text-xs">Coding with energy</p>
              </div>
            </div>

            <div className="pt-4 p-5 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-xl border border-cyan-500/30">
              <p className="text-gray-300 leading-relaxed mb-4 text-sm">
                <span className="text-cyan-400 font-semibold">Currently Seeking:</span> Internship and entry-level opportunities in AI-driven and full-stack development.
              </p>

              <button
                onClick={handleResumeDownload}
                className="w-full px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold hover:shadow-2xl hover:shadow-cyan-500/50 transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 p-6 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-cyan-500/10 rounded-2xl border border-cyan-500/30 backdrop-blur-sm animate-fade-in">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Education</h3>
            <div className="space-y-4">
              <div className="p-6 bg-white/5 rounded-xl border border-cyan-500/20">
                <h4 className="text-xl font-bold text-cyan-400 mb-2">B.Tech in Artificial Intelligence & Machine Learning</h4>
                <p className="text-white font-semibold">Sasi Institute of Technology and Engineering, Tadepalligudem</p>
                <p className="text-gray-400 mt-2">2022 - 2026 | CGPA: 8.6</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default About;
