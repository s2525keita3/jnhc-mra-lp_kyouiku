import { Quote } from 'lucide-react';
import { testimonialsData } from '@/content';

export const Testimonials = () => {
    return (
        <section className="py-16 md:py-24 bg-bg-cream">
            <div className="max-w-5xl mx-auto px-4">
                {/* セクションヘッダー */}
                <div className="text-center mb-12">
                    <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-4">
                        {testimonialsData.title}
                    </h2>
                    <p className="text-text-secondary">
                        {testimonialsData.subtitle}
                    </p>
                </div>

                {/* 参加者の声カード */}
                <div className="grid md:grid-cols-3 gap-6">
                    {testimonialsData.testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-shadow duration-300"
                        >
                            <Quote className="w-8 h-8 text-primary-300 mb-4" />
                            <p className="text-text-secondary mb-4 leading-relaxed">
                                {testimonial.comment}
                            </p>
                            <div className="border-t border-gray-100 pt-4">
                                <p className="text-sm font-medium text-primary-600">
                                    {testimonial.role}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* 注釈 */}
                <p className="text-center text-sm text-text-tertiary mt-8">
                    {testimonialsData.note}
                </p>
            </div>
        </section>
    );
};
