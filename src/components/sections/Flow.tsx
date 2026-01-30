import { flowData } from '@/content';

export const Flow = () => {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        {/* セクションタイトル */}
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-text-primary font-heading">
            {flowData.title}
          </h2>
        </div>
        
        {/* フロー */}
        <div className="relative">
          {/* 縦線（デスクトップ） */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-primary-200 -translate-x-1/2" />
          
          <div className="space-y-6 md:space-y-0">
            {flowData.steps.map((step, index) => (
              <div
                key={index}
                className={`relative animate-fade-up ${
                  index % 2 === 0 ? 'md:pr-1/2' : 'md:pl-1/2 md:ml-auto'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* モバイル用 */}
                <div className="md:hidden flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 gradient-primary rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md">
                      {step.number}
                    </div>
                    {index < flowData.steps.length - 1 && (
                      <div className="w-0.5 h-full bg-primary-200 mt-2" />
                    )}
                  </div>
                  <div className="bg-bg-cream rounded-xl p-5 flex-1 mb-2">
                    <h3 className="font-bold text-text-primary mb-1">{step.title}</h3>
                    <p className="text-sm text-text-secondary">{step.description}</p>
                  </div>
                </div>
                
                {/* デスクトップ用 */}
                <div className={`hidden md:flex items-center gap-6 ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}>
                  <div className={`flex-1 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    <div className={`bg-bg-cream rounded-xl p-6 inline-block ${
                      index % 2 === 0 ? 'mr-4' : 'ml-4'
                    }`}>
                      <h3 className="font-bold text-text-primary mb-1">{step.title}</h3>
                      <p className="text-sm text-text-secondary">{step.description}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 w-12 h-12 gradient-primary rounded-full flex items-center justify-center text-white font-bold text-xl shadow-md z-10">
                    {step.number}
                  </div>
                  <div className="flex-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
