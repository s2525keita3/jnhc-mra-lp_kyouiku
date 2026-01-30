import { useState, FormEvent } from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';

export const Contact = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        // フォームデータ取得
        const formData = new FormData(e.currentTarget);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            preferredDate: formData.get('preferredDate'),
            message: formData.get('message'),
        };

        // TODO: 実際のフォーム送信処理（API呼び出し等）
        console.log('Form submitted:', data);

        // 仮の送信処理（2秒後に完了）
        await new Promise(resolve => setTimeout(resolve, 2000));

        setIsSubmitting(false);
        setIsSubmitted(true);
    };

    if (isSubmitted) {
        return (
            <section id="contact" className="py-16 md:py-24 bg-bg-cream">
                <div className="max-w-2xl mx-auto px-4 text-center">
                    <div className="bg-white rounded-2xl shadow-card p-8 md:p-12">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-text-primary mb-4">
                            お申し込みありがとうございます
                        </h2>
                        <p className="text-text-secondary">
                            内容を確認の上、担当者より2営業日以内にご連絡いたします。
                        </p>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section id="contact" className="py-16 md:py-24 bg-bg-cream">
            <div className="max-w-2xl mx-auto px-4">
                {/* セクションヘッダー */}
                <div className="text-center mb-10">
                    <p className="text-sm font-medium text-text-tertiary tracking-widest mb-3">CONTACT</p>
                    <h2 className="text-2xl md:text-3xl font-bold text-text-primary">
                        <span className="text-primary-500">お申し込み・お問い合わせ</span>
                    </h2>
                    <p className="text-text-secondary mt-4">
                        ご不明点やご要望がございましたら、お気軽にお問い合わせください。
                    </p>
                </div>

                {/* フォーム */}
                <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-card p-6 md:p-10 space-y-6">
                    {/* お名前 */}
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-text-primary mb-2">
                            お名前 <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            placeholder="山田 太郎"
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                        />
                    </div>

                    {/* メールアドレス */}
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-2">
                            メールアドレス <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            placeholder="example@email.com"
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                        />
                    </div>

                    {/* 電話番号 */}
                    <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-text-primary mb-2">
                            電話番号 <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            required
                            placeholder="090-1234-5678"
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                        />
                    </div>

                    {/* ご希望の研修開始時期 */}
                    <div>
                        <label htmlFor="preferredDate" className="block text-sm font-medium text-text-primary mb-2">
                            ご希望の研修開始時期 <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="preferredDate"
                            name="preferredDate"
                            required
                            placeholder="例：2月1日 10:00〜12:00、2月3日 14:00以降 など"
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                        />
                        <p className="text-xs text-text-tertiary mt-1">
                            ※複数の候補日をご記入いただけると調整がスムーズです
                        </p>
                    </div>

                    {/* ご相談内容 */}
                    <div>
                        <label htmlFor="message" className="block text-sm font-medium text-text-primary mb-2">
                            ご相談内容
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            rows={4}
                            placeholder="参加予定人数、ご質問、ご要望などをご記入ください。"
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors resize-y"
                        />
                    </div>

                    {/* 送信ボタン */}
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full gradient-cta text-white font-bold py-4 rounded-xl shadow-cta hover:shadow-cta-hover transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                送信中...
                            </>
                        ) : (
                            <>
                                お申し込み・お問い合わせ
                                <ArrowRight className="w-5 h-5" />
                            </>
                        )}
                    </button>
                </form>
            </div>
        </section>
    );
};
