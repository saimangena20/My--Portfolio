import { useState } from 'react';
import { ChevronDown, Volume2, VolumeX, Github, Linkedin, Code2, Trophy } from 'lucide-react';

function Hero() {
  const [isPlaying, setIsPlaying] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const playIntroduction = () => {
    setIsPlaying(true);
    const text = "Hello! I'm Sai Mangena, an AI Full-Stack Developer specializing in building scalable web solutions and AI-powered applications. I blend Frontend Development, AI ML, and Prompt Engineering with creativity and performance.";

    const speech = new SpeechSynthesisUtterance(text);
    speech.rate = 0.9;
    speech.pitch = 1.3;
    speech.volume = 1;

    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      const femaleVoice = voices.find(voice =>
        voice.name.includes('Female') ||
        voice.name.includes('Samantha') ||
        voice.name.includes('Victoria') ||
        voice.name.includes('Zira') ||
        voice.name.includes('Microsoft Zira') ||
        voice.name.includes('Google US English Female') ||
        voice.name.includes('Google UK English Female') ||
        (voice.lang.includes('en') && voice.name.toLowerCase().includes('female'))
      );

      if (femaleVoice) {
        speech.voice = femaleVoice;
      } else {
        const anyFemaleVoice = voices.find(voice => voice.name.toLowerCase().includes('female'));
        if (anyFemaleVoice) {
          speech.voice = anyFemaleVoice;
        }
      }

      speech.onend = () => setIsPlaying(false);
      window.speechSynthesis.speak(speech);
    };

    if (window.speechSynthesis.getVoices().length === 0) {
      window.speechSynthesis.onvoiceschanged = () => {
        loadVoices();
      };
    } else {
      loadVoices();
    }
  };

  const stopIntroduction = () => {
    window.speechSynthesis.cancel();
    setIsPlaying(false);
  };

  return (
    <section id="home" className="pt-32 pb-20 px-6 min-h-screen flex items-center relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6 animate-fade-in text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
              </span>
              <span className="text-sm font-medium text-cyan-400">Available for Opportunities</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent animate-gradient">
                Sai Mangena
              </span>
            </h1>

            <h2 className="text-2xl md:text-3xl font-semibold text-cyan-400">
              AI Full-Stack Developer | AIML Enthusiast
            </h2>

            <p className="text-lg text-gray-300 leading-relaxed">
              I build <span className="text-cyan-400 font-semibold">scalable, user-friendly web solutions</span> and{' '}
              <span className="text-blue-400 font-semibold">AI-powered applications</span>, blending Frontend Development,
              AI/ML, and Prompt Engineering with creativity and performance.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-full text-cyan-400 text-sm font-medium">
                  Agentic AI
                </span>
                <span className="px-4 py-2 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-full text-blue-400 text-sm font-medium">
                  Prompt Engineer
                </span>
                <span className="px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-full text-cyan-400 text-sm font-medium">
                  Vibe Coding
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                onClick={() => scrollToSection('contact')}
                className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold hover:shadow-2xl hover:shadow-cyan-500/50 transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-2"
              >
                Hire Me
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>

              <button
                onClick={() => scrollToSection('projects')}
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold hover:shadow-2xl hover:shadow-cyan-500/50 transform hover:-translate-y-1 transition-all duration-300"
              >
                View Projects
              </button>

              <button
                onClick={isPlaying ? stopIntroduction : playIntroduction}
                className="p-4 bg-gradient-to-r from-pink-500 to-violet-600 text-white rounded-xl hover:shadow-lg hover:shadow-pink-500/50 transform hover:-translate-y-1 transition-all duration-300"
                title="Voice Introduction"
              >
                {isPlaying ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
            </div>

            <div className="flex items-center justify-center gap-4 pt-6">
              <a
                href="https://www.linkedin.com/in/durga-mangena1/"
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
                className="p-3 bg-white/5 backdrop-blur-sm text-cyan-400 rounded-lg border border-cyan-500/30 hover:bg-cyan-500/20 hover:scale-110 transition-all duration-300"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="https://github.com/saimangena20"
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                className="p-3 bg-white/5 backdrop-blur-sm text-cyan-400 rounded-lg border border-cyan-500/30 hover:bg-cyan-500/20 hover:scale-110 transition-all duration-300"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="https://www.codechef.com/users/saimangena3"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/5 backdrop-blur-sm text-orange-400 rounded-lg border border-orange-500/30 hover:bg-orange-500/20 hover:scale-110 transition-all duration-300"
                title="CodeChef"
              >
                <Trophy className="w-6 h-6" />
              </a>
              <a
                href="https://leetcode.com/u/sai_durga_/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/5 backdrop-blur-sm text-yellow-400 rounded-lg border border-yellow-500/30 hover:bg-yellow-500/20 hover:scale-110 transition-all duration-300"
                title="LeetCode"
              >
                <Code2 className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        <button
          onClick={() => scrollToSection('about')}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-cyan-400 hover:text-cyan-300 transition-colors animate-bounce"
          title="Scroll to about section"
        >
          <ChevronDown className="w-8 h-8" />
        </button>
      </div>
    </section>
  );
}

export default Hero;
