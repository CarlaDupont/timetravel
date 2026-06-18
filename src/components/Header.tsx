import { useState, useEffect } from 'react';
import { Clock, Menu, X } from 'lucide-react';

const navItems = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Assistant IA', href: '#assistant' },
  { label: 'Réservation', href: '#reservation' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('accueil');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = ['accueil', 'destinations', 'assistant', 'reservation'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    const el = document.getElementById(href.replace('#', ''));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass-dark' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <button onClick={() => handleNav('#accueil')} className="flex items-center gap-2 cursor-pointer select-none">
            <div className="relative">
              <Clock className="w-7 h-7 md:w-8 md:h-8 text-gold-400" />
              <div className="absolute inset-0 blur-md bg-gold-400/40 rounded-full" />
            </div>
            <span className="font-display text-lg md:text-xl font-semibold text-white tracking-wider">TimeTravel <span className="text-gold-400">Agency</span></span>
          </button>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button key={item.href} onClick={() => handleNav(item.href)} className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 cursor-pointer ${activeSection === item.href.replace('#', '') ? 'text-gold-400' : 'text-white/70 hover:text-white hover:bg-white/5'}`}>
                {item.label}
                {activeSection === item.href.replace('#', '') && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-gold-400 rounded-full" />}
              </button>
            ))}
          </nav>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer" aria-label="Menu">
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <div className={`md:hidden overflow-hidden transition-all duration-300 ${mobileOpen ? 'max-h-64 border-t border-white/10' : 'max-h-0'}`}>
        <nav className="flex flex-col gap-1 p-4">
          {navItems.map((item) => (
            <button key={item.href} onClick={() => handleNav(item.href)} className={`px-4 py-3 rounded-lg text-sm font-medium text-left transition-all cursor-pointer ${activeSection === item.href.replace('#', '') ? 'text-gold-400 bg-white/5' : 'text-white/70 hover:text-white hover:bg-white/5'}`}>
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
