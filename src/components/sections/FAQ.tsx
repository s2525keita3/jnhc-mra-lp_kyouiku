import { HelpCircle, ChevronDown } from 'lucide-react';
import { faqData } from '@/content';

export const FAQ = () => {
  return (
    <section className="py-20 md:py-28 bg-bg-light">
      <div className="max-w-3xl mx-auto px-4">
        {/* セクションタイトル */}
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-text-primary font-heading flex items-center justify-center gap-3">
            <HelpCircle className="w-8 h-8 text-primary-500" />
            よくある質問
          </h2>
        </div>
        
        {/* FAQ一覧 */}
        <div className="space-y-4">
          {faqData.map((faq, index) => (
            <details
              key={index}
              className="group bg-white rounded-xl shadow-card overflow-hidden animate-fade-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <summary className="flex items-center justify-between p-5 md:p-6 cursor-pointer hover:bg-bg-cream transition-colors">
                <span className="font-semibold text-text-primary pr-4 text-left">
                  {faq.question}
                </span>
                <ChevronDown className="w-5 h-5 text-text-light flex-shrink-0 transition-transform group-open:rotate-180 chevron" />
              </summary>
              <div className="px-5 md:px-6 pb-5 md:pb-6">
                <div className="pt-4 border-t border-gray-100">
                  <p className="text-text-secondary leading-relaxed text-sm md:text-base">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
