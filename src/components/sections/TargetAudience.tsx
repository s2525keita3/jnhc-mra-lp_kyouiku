import { CheckCircle, XCircle } from 'lucide-react';
import { targetData } from '@/content';

export const TargetAudience = () => {
  return (
    <section className="py-20 md:py-28 bg-bg-light">
      <div className="max-w-5xl mx-auto px-4">
        {/* セクションタイトル */}
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-text-primary font-heading">
            {targetData.title}
          </h2>
        </div>
        
        {/* カード */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* 向いている方 */}
          <div className="bg-white rounded-2xl shadow-card overflow-hidden animate-fade-up" style={{ animationDelay: '0.1s' }}>
            <div className="bg-primary-500 text-white px-6 py-4">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                {targetData.suitable.title}
              </h3>
            </div>
            <div className="p-6">
              <ul className="space-y-4">
                {targetData.suitable.items.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                    <span className="text-text-secondary">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          {/* 向いていない方 */}
          <div className="bg-white rounded-2xl shadow-card overflow-hidden animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <div className="bg-gray-500 text-white px-6 py-4">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <XCircle className="w-5 h-5" />
                {targetData.unsuitable.title}
              </h3>
            </div>
            <div className="p-6">
              <ul className="space-y-4">
                {targetData.unsuitable.items.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                    <span className="text-text-tertiary">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
