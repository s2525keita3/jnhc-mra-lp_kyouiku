import { useState, useEffect, useCallback } from 'react';
import { ArrowRight, X } from 'lucide-react';

export const StickyCta = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  const handleScroll = useCallback(() => {
    // ページの30%以上スクロールしたら表示
    const scrollPercent = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    setIsVisible(scrollPercent > 30);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  if (isDismissed || !isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md shadow-lg border-t border-gray-200 py-3 px-4 md:hidden animate-fade-up">
      <div className="flex items-center justify-between gap-3">
        <div className="flex-1">
          <p className="text-xs text-text-tertiary">新人オンライン教育プログラム</p>
          <p className="font-bold text-text-primary">
            <span className="text-lg">200,000</span>
            <span className="text-xs ml-0.5">円（税別）</span>
          </p>
        </div>
        <a
          href="#contact"
          className="gradient-cta text-white font-bold px-5 py-2.5 rounded-lg shadow-cta flex items-center gap-1.5 text-sm flex-shrink-0"
        >
          申込・相談
          <ArrowRight className="w-4 h-4" />
        </a>
        <button
          onClick={() => setIsDismissed(true)}
          className="p-1.5 text-text-light hover:text-text-secondary transition-colors"
          aria-label="閉じる"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
