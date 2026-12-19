import React from "react";
import { ArrowRight, Calculator, Phone, ChevronDown } from "lucide-react";
import { scrollToSection } from "./SectionNavigator";

export default function Hero() {
  return (
    <section
      id="home"
      data-header-theme="dark"
      className="relative min-h-[92vh] flex items-center overflow-hidden"
      style={{ backgroundColor: "#141414" }}
    >
      {/* Responsive Hero LCP Image with High Priority & Dark Overlay (Contraste >= 4.5:1) */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div
          data-hero-parallax
          className="hero-parallax-media w-full h-full"
        >
          <img
            src="/images/hero-1440.webp"
            srcSet="/images/hero-640.webp 640w, /images/hero-960.webp 960w, /images/hero-1440.webp 1440w"
            sizes="100vw"
            width={1440}
            height={804}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            alt="Appartement de prestige à Grenoble avec vue panoramique sur les massifs alpins géré par la conciergerie SHOST"
            className="w-full h-full object-cover object-center"
          />
        </div>
        {/* Dark overlay guaranteeing contrast ratio >= 4.5:1 for white text and logo */}
        <div className="absolute inset-0 bg-black/55 z-[1]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/50 backdrop-blur-[0.5px] z-[2]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 pt-36 sm:pt-40 pb-20">
        <div className="max-w-3xl text-left text-white">

          {/* Single H1 per page */}
          <h1 className="hero-h1-enter text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif leading-[1.08] mb-6 tracking-tight text-white">
            Conciergerie Airbnb à Grenoble&nbsp;: <br className="hidden sm:inline" />
            <span className="italic text-accent">
              maximisez vos <span className="hero-gold-underline">revenus locatifs</span>
            </span>
          </h1>

          {/* Value Proposition Subtitle */}
          <p className="hero-p-enter text-white/95 text-base sm:text-lg md:text-xl mb-10 leading-relaxed font-light max-w-2xl">
            SHOST prend en charge l'intégralité de votre bien en location courte durée en Isère : shooting photo HDR, sélection des voyageurs, accueil 24/7, ménage hôtelier et tarification dynamique. Profitez d'une rentabilité boostée sans aucune contrainte de temps.
          </p>

          {/* CTA Actions */}
          <div className="flex flex-col md:flex-row gap-4 md:items-center">
            <a
              href="#estimateur"
              data-magnetic-btn
              className="anim-btn cta-sheen w-full md:w-auto inline-flex items-center justify-center gap-3 bg-accent hover:bg-white text-primary px-8 py-4.5 rounded-xl text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 shadow-xl hover:shadow-accent/30 text-center"
            >
              <Calculator className="w-4 h-4 shrink-0" />
              <span>Recevoir mon estimation gratuite</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>

            <a
              href="tel:0626290649"
              className="anim-btn w-full md:w-auto inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-6 py-4.5 rounded-xl text-xs font-bold uppercase tracking-[0.15em] transition-all backdrop-blur-sm text-center whitespace-nowrap shrink-0"
              aria-label="Appeler SHOST conciergerie"
            >
              <Phone className="w-4 h-4 text-accent shrink-0" />
              <span>06 26 29 06 49</span>
            </a>
          </div>

          {/* Social Proof Mini Strip */}
          <div className="flex flex-wrap items-center gap-6 mt-12 pt-8 border-t border-white/15 text-xs text-white/90">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-white text-sm">20% TTC</span>
              <span>commission unique</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-accent text-sm">0€</span>
              <span>abonnement fixe</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-white text-sm">Tarification dynamique</span>
              <span>ajustée chaque jour selon la demande.</span>
            </div>
          </div>

          {/* Quick scroll down to next section */}
          <div className="mt-8">
            <button
              type="button"
              onClick={() => scrollToSection("services")}
              className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-white/95 hover:text-white bg-white/10 hover:bg-white/20 backdrop-blur-md px-4 py-2.5 rounded-full border border-white/20 transition-all cursor-pointer shadow-sm"
              aria-label="Défiler vers la section suivante : Nos Services"
            >
              <span>Découvrir nos services</span>
              <ChevronDown className="w-3.5 h-3.5 text-accent group-hover:translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
