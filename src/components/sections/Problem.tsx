import { Users, Clock, HelpCircle, FileWarning, AlertTriangle } from 'lucide-react';
import { problemData } from '@/content';

const iconMap: Record<string, React.ElementType> = {
  users: Users,
  clock: Clock,
  helpCircle: HelpCircle,
  fileWarning: FileWarning,
  alertTriangle: AlertTriangle,
};

export const Problem = () => {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        {/* セクションタイトル */}
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-text-primary font-heading">
            {problemData.title}
          </h2>
        </div>
        
        {/* 問題リスト */}
        <div className="space-y-4 mb-12">
          {problemData.items.map((item, index) => {
            const Icon = iconMap[item.icon] || AlertTriangle;
            return (
              <div
                key={index}
                className="flex items-start gap-4 p-5 bg-bg-cream rounded-xl border border-gray-100 animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex-shrink-0 w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
                  <Icon className="w-5 h-5 text-red-500" />
                </div>
                <p className="text-base md:text-lg text-text-secondary leading-relaxed pt-1.5">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
        
        {/* 結論 */}
        <div className="text-center animate-fade-up" style={{ animationDelay: '0.5s' }}>
          <div className="inline-block bg-primary-50 border border-primary-200 rounded-2xl px-8 py-6">
            <p className="text-lg md:text-xl font-semibold text-primary-700">
              {problemData.conclusion}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
