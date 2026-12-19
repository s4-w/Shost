import { Search, Camera, Key, Wallet } from "lucide-react";
import { useLanguage } from "@/src/context/LanguageContext";
import SectionFooterNav from "./SectionFooterNav";

export default function Process() {
  const { language } = useLanguage();

  const steps = [
    {
      icon: Search,
      title: language === 'fr' ? "Estimation & Rencontre" : "Estimation & Meeting",
      description: language === 'fr' ? "Nous analysons le potentiel de votre bien et définissons ensemble vos objectifs de revenus lors d'une visite personnalisée." : "We analyze your property's potential and define your income goals together during a personalized visit."
    },
    {
      icon: Camera,
      title: language === 'fr' ? "Mise en Valeur" : "Highlighting",
      description: language === 'fr' ? "Shooting photo, rédaction d'annonces optimisées et diffusion sur les plus grandes plateformes de réservation." : "Photo shoot, optimized listing writing, and distribution on major booking platforms."
    },
    {
      icon: Key,
      title: language === 'fr' ? "Gestion Opérationnelle" : "Operational Management",
      description: language === 'fr' ? "Nous prenons le relais : sélection des voyageurs, accueil, ménage hôtelier et maintenance de votre bien 24/7." : "We take over: guest selection, welcome, hotel-standard cleaning, and 24/7 property maintenance."
    },
    {
      icon: Wallet,
      title: language === 'fr' ? "Revenus & Sérénité" : "Income & Peace of Mind",
      description: language === 'fr' ? "Suivez vos performances en temps réel sur votre espace propriétaire et recevez vos revenus chaque mois, sans effort." : "Track your performance in real-time and receive your income every month, effortlessly."
    }
  ];

  return (
    <section
      id="processus"
      data-header-theme="light"
      className="py-24 bg-white rounded-t-[2.5rem] md:rounded-t-[4rem] -mt-10 md:-mt-16 relative z-10 scroll-mt-24 md:scroll-mt-28"
    >
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span
            data-gold-rule
            data-reveal
            className="gold-rule-eyebrow gold-rule-center text-[#111] uppercase tracking-[0.3em] text-[10px] font-bold mb-4 block"
          >
            {language === 'fr' ? 'Simplicité & Transparence' : 'Simplicity & Transparency'}
          </span>
          <h2
            data-heading-mask
            aria-label={language === 'fr' ? 'Votre projet en 4 étapes' : 'Your project in 4 steps'}
            className="text-4xl md:text-5xl font-serif text-[#111]"
          >
            <span className="heading-mask-line">
              <span className="heading-mask-inner">
                {language === 'fr' ? 'Votre projet en 4 étapes' : 'Your project in 4 steps'}
              </span>
            </span>
          </h2>
        </div>

        <div
          data-process-timeline
          data-reveal-stagger
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative"
        >
          {/* Base + Progressive Gold Line (Desktop Horizontal) */}
          <div className="hidden lg:block absolute top-[40px] left-[12.5%] right-[12.5%] h-[2px] bg-black/10 -z-0 overflow-hidden" aria-hidden="true">
            <div className="process-line-horizontal-fill w-full h-full" />
          </div>

          {/* Base + Progressive Gold Line (Mobile Vertical) */}
          <div className="md:hidden absolute top-6 bottom-6 left-1/2 -translate-x-1/2 w-[2px] bg-black/10 -z-0 overflow-hidden" aria-hidden="true">
            <div className="process-line-vertical-fill w-full h-full" />
          </div>
          
          {steps.map((step, index) => (
            <div
              key={index}
              data-reveal
              className="flex flex-col items-center text-center group relative z-10"
            >
              <div className="w-20 h-20 bg-surface flex items-center justify-center mb-8 relative transition-all duration-500 group-hover:bg-black">
                <span
                  data-process-badge
                  className="absolute -top-3 -right-3 w-8 h-8 bg-[#c5a059] text-black text-xs font-bold flex items-center justify-center rounded-full z-20 shadow-lg border-2 border-white"
                >
                  {index + 1}
                </span>
                <step.icon className="w-8 h-8 text-[#111] transition-colors duration-500 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-serif mb-4 text-[#111]">{step.title}</h3>
              <p className="text-[#111] text-sm leading-relaxed max-w-[250px] font-normal">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <SectionFooterNav
          prevId="estimateur"
          prevLabel="Simulateur de Revenus"
          nextId="faq"
          nextLabel="Foire Aux Questions"
          theme="light"
        />
      </div>
    </section>
  );
}
