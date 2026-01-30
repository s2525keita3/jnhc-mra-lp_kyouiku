import { ArrowRight, MessageCircle } from 'lucide-react';
import { heroData } from '@/content';

export const Hero = () => {
  return (
    <section className="relative pt-24 pb-20 md:pt-32 md:pb-28 gradient-bg overflow-hidden">
      {/* 背景装飾 */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500 opacity-[0.03] rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-400 opacity-[0.05] rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="text-center space-y-8 animate-fade-up">
          {/* バッジ */}
          <div className="inline-flex items-center gap-2 bg-white border border-primary-200 text-primary-700 text-sm font-medium px-4 py-2 rounded-full shadow-sm">
            <span className="w-2 h-2 bg-primary-500 rounded-full" />
            {heroData.badge}
          </div>

          {/* メインキャッチ */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight font-heading text-text-primary">
            {heroData.catchCopy}
          </h1>

          {/* 商品名・タグライン */}
          <div className="space-y-3">
            <p className="text-xl md:text-2xl lg:text-3xl text-primary-600 font-bold">
              {heroData.productName}
            </p>
            <p className="text-base md:text-lg text-primary-600 font-semibold">
              ― {heroData.tagline} ―
            </p>
          </div>

          {/* 価格・形式 */}
          <div className="flex flex-wrap justify-center gap-4 text-sm md:text-base">
            <div className="bg-white border border-gray-200 px-4 py-2 rounded-lg shadow-sm text-center">
              <span className="font-bold text-2xl md:text-3xl text-text-primary">{heroData.price}</span>
              <span className="text-text-tertiary ml-1">{heroData.priceUnit}</span>
              {heroData.priceNote && (
                <p className="text-xs text-primary-600 font-medium mt-1">{heroData.priceNote}</p>
              )}
            </div>
            <div className="bg-white border border-gray-200 px-4 py-2 rounded-lg shadow-sm text-center">
              <span className="text-text-secondary">{heroData.format}</span>
              {heroData.formatNote && (
                <p className="text-xs text-primary-600 font-medium mt-1">{heroData.formatNote}</p>
              )}
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <a
              href="#contact"
              className="group gradient-cta text-white font-bold px-8 py-4 rounded-xl shadow-cta hover:shadow-cta-hover transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              {heroData.cta.primary}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="group bg-white border-2 border-primary-500 text-primary-600 font-bold px-8 py-4 rounded-xl hover:bg-primary-50 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              {heroData.cta.secondary}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
