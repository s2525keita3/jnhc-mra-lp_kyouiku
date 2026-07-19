import { ArrowRight, MessageCircle, Mail, Phone } from 'lucide-react';
import { closingData, heroData } from '@/content';

export const Closing = () => {
  return (
    <section id="contact" className="py-20 md:py-28 bg-primary-500">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center animate-fade-up">
          {/* タイトル */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white font-heading whitespace-pre-line leading-tight mb-4">
            {closingData.title}
          </h2>
          <p className="text-primary-100 text-lg mb-4">
            {closingData.subtitle}
          </p>
          <p className="text-white text-xl font-bold mb-10">
            {closingData.tagline}
          </p>
          
          {/* 価格リマインダー */}
          <div className="inline-block bg-white/10 backdrop-blur-sm rounded-2xl px-8 py-4 mb-10">
            <span className="text-white/80 text-sm">研修費用</span>
            <div className="text-white">
              <span className="text-4xl md:text-5xl font-bold">{heroData.price}</span>
              <span className="text-lg ml-1">{heroData.priceUnit}</span>
            </div>
          </div>
          
          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a
              href="mailto:info@jnhc-mra.or.jp?subject=新人教育プログラムのお申込"
              className="group gradient-cta text-white font-bold px-8 py-4 rounded-xl shadow-cta hover:shadow-cta-hover transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <Mail className="w-5 h-5" />
              {closingData.cta.primary}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="mailto:info@jnhc-mra.or.jp?subject=新人教育プログラムのご相談"
              className="group bg-white text-primary-600 font-bold px-8 py-4 rounded-xl hover:bg-primary-50 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              {closingData.cta.secondary}
            </a>
          </div>
          
          {/* 連絡先情報 */}
          <div className="border-t border-white/20 pt-8">
            <p className="text-white font-semibold mb-2">
              {closingData.contact.organization}
            </p>
            <p className="text-primary-100 text-sm mb-4">
              {closingData.contact.note}
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <a href="mailto:info@jnhc-mra.or.jp" className="text-white/90 hover:text-white flex items-center gap-2 transition-colors">
                <Mail className="w-4 h-4" />
                info@jnhc-mra.or.jp
              </a>
              <a href="tel:04534510083" className="text-white/90 hover:text-white flex items-center gap-2 transition-colors">
                <Phone className="w-4 h-4" />
                045-3451-0083（受付：平日09:00-18:00）
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
