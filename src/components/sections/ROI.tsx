import { TrendingDown, TrendingUp, Plus, ArrowDown } from 'lucide-react';
import { roiData } from '@/content';

export const ROI = () => {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-5xl mx-auto px-4">
        {/* セクションタイトル */}
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-text-primary font-heading whitespace-pre-line leading-tight">
            {roiData.title}
          </h2>
        </div>
        
        {/* 機会損失の計算 - 図解 */}
        <div className="mb-16 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          <div className="bg-bg-cream rounded-2xl p-6 md:p-10">
            <h3 className="text-lg md:text-xl font-bold text-text-primary mb-8 text-center">
              社内教育のコスト構造
            </h3>
            
            {/* 計算フロー */}
            <div className="space-y-4 max-w-2xl mx-auto">
              {/* 前提 */}
              <div className="bg-white rounded-xl p-4 md:p-5 border border-gray-200 shadow-sm">
                <p className="text-sm text-text-tertiary mb-1">前提</p>
                <p className="text-lg md:text-xl font-bold text-text-primary">
                  {roiData.calculation.premise}
                </p>
              </div>
              
              <div className="flex justify-center">
                <ArrowDown className="w-5 h-5 text-text-light" />
              </div>
              
              {/* 日次損失 */}
              <div className="bg-white rounded-xl p-4 md:p-5 border border-gray-200 shadow-sm">
                <p className="text-sm text-text-tertiary mb-1">教育に充てる時間</p>
                <p className="text-lg md:text-xl font-bold text-text-primary">
                  {roiData.calculation.daily}
                </p>
              </div>
              
              <div className="flex justify-center">
                <ArrowDown className="w-5 h-5 text-text-light" />
              </div>
              
              {/* 合計 */}
              <div className="bg-red-50 rounded-xl p-4 md:p-5 border border-red-200">
                <div className="flex items-center gap-2 mb-1">
                  <TrendingDown className="w-5 h-5 text-red-600" />
                  <p className="text-sm text-red-700 font-medium">機会損失</p>
                </div>
                <p className="text-xl md:text-2xl font-bold text-red-700">
                  {roiData.calculation.total}
                </p>
              </div>
              
              <div className="flex justify-center">
                <ArrowDown className="w-5 h-5 text-text-light" />
              </div>
              
              {/* 結論 */}
              <div className="bg-green-50 rounded-xl p-4 md:p-5 border border-green-200">
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="w-5 h-5 text-green-700" />
                  <p className="text-sm text-green-700 font-medium">結論</p>
                </div>
                <p className="text-xl md:text-2xl font-bold text-green-800">
                  {roiData.calculation.conclusion}
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* 隠れコスト */}
        <div className="mb-16 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <h3 className="text-lg md:text-xl font-bold text-text-primary mb-6 flex items-center gap-2">
            <Plus className="w-5 h-5 text-accent-500" />
            さらに"隠れコスト"が上乗せされる
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {roiData.hiddenCosts.map((cost, index) => (
              <div
                key={index}
                className="bg-accent-50 border border-accent-200 rounded-xl p-5"
              >
                <div className="text-accent-600 font-bold text-2xl mb-2">＋</div>
                <p className="text-text-primary font-semibold mb-1">
                  {cost.title}
                </p>
                <p className="text-text-tertiary text-sm">
                  {cost.description}
                </p>
              </div>
            ))}
          </div>
        </div>
        
        {/* まとめ引用 */}
        <div className="animate-fade-up" style={{ animationDelay: '0.3s' }}>
          <div className="bg-primary-50 border border-primary-200 rounded-2xl p-6 md:p-8">
            <p className="text-text-secondary leading-loose whitespace-pre-line text-sm md:text-base">
              {roiData.quote}
            </p>
            <div className="mt-6 pt-6 border-t border-primary-200">
              <p className="text-lg md:text-xl font-bold text-primary-700 whitespace-pre-line text-center">
                {roiData.conclusion}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
