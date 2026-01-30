import { Calendar, Clock, Monitor, Info } from 'lucide-react';
import { curriculumData } from '@/content';

export const Curriculum = () => {
  return (
    <section className="py-20 md:py-28 bg-bg-light">
      <div className="max-w-5xl mx-auto px-4">
        {/* セクションタイトル */}
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-text-primary font-heading mb-4">
            {curriculumData.title}
          </h2>
          <p className="text-lg text-text-secondary">
            {curriculumData.subtitle}
          </p>
        </div>
        
        {/* 形式バッジ */}
        <div className="flex flex-wrap justify-center gap-3 mb-8 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          <span className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-lg text-sm text-text-secondary shadow-sm">
            <Monitor className="w-4 h-4 text-primary-500" />
            {curriculumData.format.method}
          </span>
          <span className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-lg text-sm text-text-secondary shadow-sm">
            <Calendar className="w-4 h-4 text-primary-500" />
            {curriculumData.format.duration}
          </span>
          <span className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-lg text-sm text-text-secondary shadow-sm">
            <Clock className="w-4 h-4 text-primary-500" />
            {curriculumData.format.break}
          </span>
        </div>
        
        {/* 日程カスタマイズ可能の注記 */}
        {curriculumData.note && (
          <div className="flex justify-center mb-10 animate-fade-up" style={{ animationDelay: '0.15s' }}>
            <span className="inline-flex items-center gap-2 bg-accent-50 border border-accent-200 px-4 py-2 rounded-lg text-sm text-accent-700">
              <Info className="w-4 h-4" />
              {curriculumData.note}
            </span>
          </div>
        )}
        
        {/* カリキュラム一覧 */}
        <div className="space-y-6">
          {curriculumData.days.map((day, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-card overflow-hidden animate-fade-up"
              style={{ animationDelay: `${(index + 2) * 0.1}s` }}
            >
              {/* 日付ヘッダー */}
              <div className="bg-primary-500 text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="text-2xl md:text-3xl font-bold">Day {day.day}</span>
                  <span className="text-primary-100">（{day.weekday}）</span>
                </div>
                <span className="text-primary-100 text-sm md:text-base">{day.time}</span>
              </div>
              
              {/* コンテンツ */}
              <div className="p-6">
                <h3 className="text-lg md:text-xl font-bold text-text-primary mb-3">
                  {day.theme}
                </h3>
                
                {/* 到達目標 */}
                <div className="bg-primary-50 rounded-xl p-4 mb-4">
                  <p className="text-sm text-primary-600 font-medium mb-1">到達目標</p>
                  <p className="text-text-secondary text-sm md:text-base leading-relaxed">
                    {day.goal}
                  </p>
                </div>
                
                {/* ポイント */}
                <ul className="space-y-2">
                  {day.points.map((point, pIndex) => (
                    <li key={pIndex} className="flex items-start gap-2 text-sm text-text-tertiary">
                      <span className="text-primary-500 mt-0.5">•</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
