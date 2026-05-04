import { useState } from 'react';
import { Menu, X, Download, Moon, Sun } from 'lucide-react';

interface NavigationProps {
  activeSection: string;
  themeMode: 'dark' | 'normal';
  onToggleTheme: () => void;
}

function Navigation({ activeSection, themeMode, onToggleTheme }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isNormalTheme = themeMode === 'normal';

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-lg border-b shadow-lg transition-colors duration-300 ${
      isNormalTheme
        ? 'bg-slate-900/80 border-cyan-400/20 shadow-cyan-500/5'
        : 'bg-slate-900/95 border-cyan-500/20 shadow-cyan-500/10'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Sai Mangena
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-sm font-medium transition-all duration-200 ${
                  activeSection === item.id
                    ? 'text-cyan-400 scale-110'
                    : 'text-gray-300 hover:text-cyan-400'
                }`}
              >
                {item.label}
              </button>
            ))}

            <button
              type="button"
              onClick={onToggleTheme}
              title={isNormalTheme ? 'Switch to dark mode' : 'Switch to normal mode'}
              aria-label={isNormalTheme ? 'Switch to dark mode' : 'Switch to normal mode'}
              className="p-2.5 bg-white/5 text-cyan-300 rounded-lg border border-cyan-500/30 hover:bg-white/10 hover:text-cyan-200 transition-all duration-200"
            >
              {isNormalTheme ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            <a
              href="/Mangena_Sai_Durga_Resume.pdf"
              download="Mangena_Sai_Durga_Resume.pdf"
              className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transform hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Resume
            </a>
          </div>

          <button
            className="md:hidden text-cyan-400"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t border-cyan-500/20 animate-fade-in">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left text-gray-300 hover:text-cyan-400 font-medium transition-colors"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={onToggleTheme}
                title={isNormalTheme ? 'Switch to dark mode' : 'Switch to normal mode'}
                aria-label={isNormalTheme ? 'Switch to dark mode' : 'Switch to normal mode'}
                className="text-left mt-2 px-4 py-3 bg-white/5 text-cyan-300 rounded-lg border border-cyan-500/30 hover:bg-white/10 transition-all duration-200 flex items-center gap-2"
              >
                {isNormalTheme ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                {isNormalTheme ? 'Dark Mode' : 'Normal Mode'}
              </button>

              <a
                href="/Mangena_Sai_Durga_Resume.pdf"
                download="Mangena_Sai_Durga_Resume.pdf"
                className="mt-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navigation;
