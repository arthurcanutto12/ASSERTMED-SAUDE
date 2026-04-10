import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../constants';
import Button from './Button';

interface HeaderProps {
  onNavigate: (page: 'home' | 'about' | 'equiparacao' | 'contact' | 'solutions' | 'target-audience') => void;
  onOpenService: (slug: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, onOpenService }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    if (href === '#about') {
      onNavigate('about');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (href === '#equiparacao') {
      onNavigate('equiparacao');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (href === '#contact') {
      onNavigate('contact');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (href === '#solutions') {
      onNavigate('solutions');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (href === '#target') {
      onNavigate('target-audience');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      onNavigate('home');
      // Small timeout to allow render if switching from 'about' to 'home'
      setTimeout(() => {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else if (href === '#') {
           window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 100);
    }
    setMobileMenuOpen(false);
  };

  const handleLogoClick = () => {
    onNavigate('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCNPJ = () => {
    onOpenService('abertura-cnpj');
    setMobileMenuOpen(false);
  };

  const handleOpenWhatsapp = () => {
    window.open('https://wa.me/5582996908596?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20AssertMED%20Sa%C3%BAde%20e%20gostaria%20de%20falar%20com%20um%20especialista.', '_blank');
  };

  // Logotipo Imagem
  const Logo = () => (
    <img 
      src="https://i.ibb.co/k63GfZmv/ASSERT-MED-LOGO-OFICIAL-2.png" 
      alt="AssertMED Saúde Logotipo" 
      className="h-10 md:h-14 w-auto object-contain transition-opacity hover:opacity-90"
    />
  );

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-lg shadow-sm py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        
        {/* Logo */}
        <div className="cursor-pointer hover:opacity-90 transition-opacity" onClick={handleLogoClick}>
          <Logo />
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <button 
              key={item.label} 
              onClick={() => handleNavClick(item.href)}
              className="text-sm font-bold text-daylight-blue/80 hover:text-daylight-blue hover:-translate-y-0.5 transition-all relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-daylight-green hover:after:w-full after:transition-all after:duration-300 uppercase tracking-wide bg-transparent border-none cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <Button 
            variant="primary" 
            className="!py-2 !px-6 text-xs font-bold uppercase tracking-wider shadow-none hover:shadow-lg"
            onClick={handleOpenCNPJ}
          >
            Abra seu CNPJ
          </Button>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-daylight-blue"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-xl md:hidden p-6 flex flex-col gap-4 animate-fade-up">
           {NAV_ITEMS.map((item) => (
            <button 
              key={item.label} 
              onClick={() => handleNavClick(item.href)}
              className="text-lg font-bold text-daylight-blue py-3 border-b border-gray-50 flex justify-between items-center group uppercase tracking-wide bg-transparent border-none w-full text-left"
            >
              {item.label}
              <span className="text-daylight-green opacity-0 group-hover:opacity-100 transition-opacity">→</span>
            </button>
          ))}
          <Button 
            variant="primary" 
            className="w-full mt-4"
            onClick={handleOpenWhatsapp}
          >
            Falar no WhatsApp
          </Button>
           <Button 
            variant="outline" 
            className="w-full"
            onClick={handleOpenCNPJ}
          >
            Abra seu CNPJ
          </Button>
        </div>
      )}
    </header>
  );
};

export default Header;