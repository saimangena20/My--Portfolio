import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Navigation from './components/Navigation';

type ThemeMode = 'dark' | 'normal';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [themeMode, setThemeMode] = useState<ThemeMode>('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('portfolio-theme') as ThemeMode | null;

    if (savedTheme === 'dark' || savedTheme === 'normal') {
      setThemeMode(savedTheme);
      return;
    }

    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setThemeMode(prefersDark ? 'dark' : 'normal');
  }, []);

  useEffect(() => {
    localStorage.setItem('portfolio-theme', themeMode);
  }, [themeMode]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });

      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`min-h-screen app-background ${themeMode === 'normal' ? 'theme-normal' : 'theme-dark'}`}>
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div className="bg-grid-overlay"></div>
        <div className="bg-light-sweep"></div>
        <div className="bg-orb bg-orb-cyan"></div>
        <div className="bg-orb bg-orb-blue"></div>
        <div className="bg-orb bg-orb-indigo"></div>
      </div>

      <div className="relative z-10">
        <Navigation
          activeSection={activeSection}
          themeMode={themeMode}
          onToggleTheme={() => setThemeMode((prev) => (prev === 'dark' ? 'normal' : 'dark'))}
        />
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </div>
    </div>
  );
}

export default App;
