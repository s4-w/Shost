import React, { lazy, Suspense } from "react";
import Hero from "@/components/Hero";
import MarqueeStrip from "@/components/MarqueeStrip";
import Services from "@/components/Services";
import Fees from "@/components/Fees";
import Process from "@/components/Process";
import FAQ from "@/components/FAQ";
import About from "@/components/About";
import Contact from "@/components/Contact";
import { useSSRComponent } from "@/src/context/SSRContext";

const RevenueEstimator = lazy(() => import("@/components/RevenueEstimator"));

const EstimatorFallback = () => (
  <section
    id="estimateur"
    data-header-theme="light"
    className="py-32 bg-[#F8F9FA] rounded-t-[2.5rem] md:rounded-t-[4rem] -mt-10 md:-mt-16 relative z-10 min-h-[1750px] lg:min-h-[1200px]"
    aria-hidden="true"
  />
);

export default function HomePage() {
  const ActiveRevenueEstimator = useSSRComponent("RevenueEstimator", RevenueEstimator);

  return (
    <>
      <Hero />
      <MarqueeStrip />
      <Services />
      <Fees />
      <Suspense fallback={<EstimatorFallback />}>
        <ActiveRevenueEstimator />
      </Suspense>
      <Process />
      <FAQ />
      <About />
      <section
        data-header-theme="dark"
        className="pt-20 pb-28 md:pt-24 md:pb-32 bg-primary text-white rounded-t-[2.5rem] md:rounded-t-[4rem] -mt-10 md:-mt-16 relative z-10"
      >
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2
              data-heading-mask
              aria-label="Combien rapporterait votre logement ?"
              className="text-3xl sm:text-4xl md:text-5xl font-serif leading-tight text-white"
            >
              <span className="heading-mask-line">
                <span className="heading-mask-inner">Combien rapporterait votre logement ?</span>
              </span>
            </h2>
            <p data-reveal data-reveal-delay="80" className="text-white/85 text-base sm:text-lg font-light leading-relaxed max-w-2xl mx-auto">
              Indiquez l'adresse et la surface : vous recevez une estimation écrite sous 24 h, gratuite et sans engagement.
            </p>
            <div data-reveal data-reveal-delay="160" className="pt-2">
              <a
                href="#estimateur"
                data-magnetic-btn
                className="anim-btn inline-flex items-center justify-center bg-accent hover:bg-white text-primary px-8 py-4 rounded-xl text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 shadow-xl"
              >
                Recevoir mon estimation
              </a>
            </div>
          </div>
        </div>
      </section>
      <Contact />
    </>
  );
}
