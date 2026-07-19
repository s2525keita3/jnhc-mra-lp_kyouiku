import { lazy, Suspense } from 'react';

// Layout Components
import { Header, Footer, StickyCta } from '@/components/layout';

// Sections (Lazy loaded for performance)
const Hero = lazy(() => import('@/components/sections').then(m => ({ default: m.Hero })));
const Problem = lazy(() => import('@/components/sections').then(m => ({ default: m.Problem })));
const Solution = lazy(() => import('@/components/sections').then(m => ({ default: m.Solution })));
const ROI = lazy(() => import('@/components/sections').then(m => ({ default: m.ROI })));
const Curriculum = lazy(() => import('@/components/sections').then(m => ({ default: m.Curriculum })));
const Features = lazy(() => import('@/components/sections').then(m => ({ default: m.Features })));
// 実在する受講者の声が用意でき次第、再表示する
// const Testimonials = lazy(() => import('@/components/sections').then(m => ({ default: m.Testimonials })));
const Supervisor = lazy(() => import('@/components/sections').then(m => ({ default: m.Supervisor })));
const TargetAudience = lazy(() => import('@/components/sections').then(m => ({ default: m.TargetAudience })));
const Flow = lazy(() => import('@/components/sections').then(m => ({ default: m.Flow })));
const FAQ = lazy(() => import('@/components/sections').then(m => ({ default: m.FAQ })));
const Contact = lazy(() => import('@/components/sections').then(m => ({ default: m.Contact })));
const Closing = lazy(() => import('@/components/sections').then(m => ({ default: m.Closing })));

// Loading fallback
const SectionFallback = ({ height = 'h-96' }: { height?: string }) => (
  <div className={`${height} flex items-center justify-center`}>
    <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
  </div>
);

function App() {
  return (
    <div className="min-h-screen bg-white text-text-primary font-sans selection:bg-primary-500 selection:text-white">
      <Header />

      <main>
        {/* Hero - ファーストビュー */}
        <Suspense fallback={<SectionFallback height="h-screen" />}>
          <Hero />
        </Suspense>

        {/* 問題提起 */}
        <Suspense fallback={<SectionFallback />}>
          <Problem />
        </Suspense>

        {/* 解決策 */}
        <Suspense fallback={<SectionFallback />}>
          <Solution />
        </Suspense>

        {/* ROI - 価格納得セクション */}
        <Suspense fallback={<SectionFallback />}>
          <ROI />
        </Suspense>

        {/* カリキュラム */}
        <Suspense fallback={<SectionFallback />}>
          <Curriculum />
        </Suspense>

        {/* 特徴 */}
        <Suspense fallback={<SectionFallback />}>
          <Features />
        </Suspense>

        {/* 監修者 */}
        <Suspense fallback={<SectionFallback />}>
          <Supervisor />
        </Suspense>

        {/* 向いている/向いていない */}
        <Suspense fallback={<SectionFallback />}>
          <TargetAudience />
        </Suspense>

        {/* 申込〜実施の流れ */}
        <Suspense fallback={<SectionFallback />}>
          <Flow />
        </Suspense>

        {/* FAQ */}
        <Suspense fallback={<SectionFallback />}>
          <FAQ />
        </Suspense>

        {/* お申し込みフォーム */}
        <Suspense fallback={<SectionFallback />}>
          <Contact />
        </Suspense>

        {/* 最終CTA */}
        <Suspense fallback={<SectionFallback />}>
          <Closing />
        </Suspense>
      </main>

      <Footer />
      <StickyCta />
    </div>
  );
}

export default App;
