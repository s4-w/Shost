import React, { lazy, Suspense } from "react";
import Hero from "@/components/Hero";
import Services from "@/components/Services";

const Fees = lazy(() => import("@/components/Fees"));
const RevenueEstimator = lazy(() => import("@/components/RevenueEstimator"));
const Process = lazy(() => import("@/components/Process"));
const FAQ = lazy(() => import("@/components/FAQ"));
const About = lazy(() => import("@/components/About"));
const Contact = lazy(() => import("@/components/Contact"));

const SectionFallback = () => <div className="min-h-[300px]" aria-hidden="true" />;

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Suspense fallback={<SectionFallback />}>
        <Fees />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <RevenueEstimator />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Process />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <FAQ />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <About />
      </Suspense>
      <section
        data-header-theme="dark"
        className="pt-20 pb-28 md:pt-24 md:pb-32 bg-primary text-white rounded-t-[2.5rem] md:rounded-t-[4rem] -mt-10 md:-mt-16 relative z-10"
      >
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif leading-tight text-white">
              Combien rapporterait votre logement ?
            </h2>
            <p className="text-white/85 text-base sm:text-lg font-light leading-relaxed max-w-2xl mx-auto">
              Donnez l'adresse et la surface : je vous envoie une estimation écrite sous 24 h, gratuite et sans engagement.
            </p>
            <div className="pt-2">
              <a
                href="#estimateur"
                className="inline-flex items-center justify-center bg-accent hover:bg-white text-primary px-8 py-4 rounded-xl text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 shadow-xl"
              >
                Recevoir mon estimation
              </a>
            </div>
          </div>
        </div>
      </section>
      <Suspense fallback={<SectionFallback />}>
        <Contact />
      </Suspense>
    </>
  );
}
