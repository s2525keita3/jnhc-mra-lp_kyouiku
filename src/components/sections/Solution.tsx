import { CheckCircle } from 'lucide-react';
import { solutionData } from '@/content';

export const Solution = () => {
  return (
    <section className="py-20 md:py-28 bg-bg-light">
      <div className="max-w-4xl mx-auto px-4">
        {/* セクションタイトル */}
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-text-primary font-heading mb-4">
            {solutionData.title}
          </h2>
          <p className="text-lg text-text-secondary">
            {solutionData.subtitle}
          </p>
        </div>
        
        {/* ポイント */}
        <div className="grid gap-6 mb-12">
          {solutionData.points.map((point, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 md:p-8 shadow-card hover:shadow-card-hover transition-shadow animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 gradient-primary rounded-full flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-text-primary mb-2">
                    {point.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* 注意書き */}
        <div className="bg-white border-l-4 border-primary-500 rounded-r-xl p-6 animate-fade-up" style={{ animationDelay: '0.4s' }}>
          <p className="text-text-secondary whitespace-pre-line leading-relaxed">
            {solutionData.note}
          </p>
        </div>
      </div>
    </section>
  );
};
