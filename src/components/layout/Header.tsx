import { useState, useEffect, useCallback } from 'react';
import { ArrowRight } from 'lucide-react';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 50);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-md py-2' 
        : 'bg-transparent py-4'
    }`}>
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
        <div className="text-sm md:text-base font-bold leading-tight text-text-primary transition-colors">
          <span className="hidden md:inline">一般社団法人 全国訪問看護経営研究協会</span>
          <span className="md:hidden">全国訪問看護経営研究協会</span>
        </div>
        <a
          href="#contact"
          className={`flex items-center gap-1.5 font-bold px-4 py-2 rounded-lg transition-all duration-300 text-sm ${
            isScrolled
              ? 'gradient-cta text-white shadow-cta hover:shadow-cta-hover'
              : 'bg-white/90 text-primary-600 hover:bg-white'
          }`}
        >
          <span className="hidden sm:inline">お申込・ご相談</span>
          <span className="sm:hidden">お申込</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </header>
  );
};
