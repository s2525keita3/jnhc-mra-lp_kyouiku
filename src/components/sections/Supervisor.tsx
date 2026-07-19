import { Award } from 'lucide-react';
import { supervisorData } from '@/content';

export const Supervisor = () => {
    return (
        <section className="py-16 md:py-24 bg-bg-cream">
            <div className="max-w-3xl mx-auto px-4">
                <div className="text-center mb-10">
                    <h2 className="text-2xl md:text-3xl font-bold text-text-primary">
                        {supervisorData.title}
                    </h2>
                </div>
                <div className="bg-white rounded-2xl p-8 shadow-card">
                    <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary-50 flex items-center justify-center">
                            <Award className="w-6 h-6 text-primary-500" />
                        </div>
                        <div>
                            <p className="text-lg font-bold text-text-primary">
                                {supervisorData.name}
                            </p>
                            <p className="text-sm text-primary-600 font-medium mb-3">
                                {supervisorData.role}
                            </p>
                            <p className="text-text-secondary leading-relaxed">
                                {supervisorData.description}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
