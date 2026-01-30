import { Shield, Target, ClipboardCheck } from 'lucide-react';
import { featuresData } from '@/content';

const iconMap: Record<string, React.ElementType> = {
  shield: Shield,
  target: Target,
  clipboardCheck: ClipboardCheck,
};

export const Features = () => {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-5xl mx-auto px-4">
        {/* セクションタイトル */}
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-text-primary font-heading">
            {featuresData.title}
          </h2>
        </div>
        
        {/* 特徴カード */}
        <div className="grid md:grid-cols-3 gap-6">
          {featuresData.features.map((feature, index) => {
            const Icon = iconMap[feature.icon] || Shield;
            return (
              <div
                key={index}
                className="bg-bg-cream rounded-2xl p-6 md:p-8 hover-lift animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 gradient-primary rounded-xl flex items-center justify-center mb-5">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-text-primary mb-3">
                  {feature.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
