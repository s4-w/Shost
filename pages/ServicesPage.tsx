import React from "react";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Contact from "@/components/Contact";

export default function ServicesPage() {
  return (
    <div data-header-theme="light" className="pt-28 md:pt-32 pb-16 bg-surface">
      <div className="container mx-auto px-6 max-w-5xl text-left mb-20 md:mb-24">
        <span className="text-black uppercase tracking-[0.25em] text-xs font-extrabold mb-3 inline-flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent inline-block" />
          Gestion Locative Clé en Main
        </span>
        <h1 className="hero-h1-enter text-3xl md:text-5xl font-serif text-black mb-6 leading-tight font-semibold">
          Services de conciergerie Airbnb à Grenoble et en Isère
        </h1>
        <p className="hero-p-enter text-black/85 text-base md:text-lg font-normal leading-relaxed max-w-3xl">
          De la création d'annonce optimisée jusqu'au ménage hôtelier et à la tarification dynamique, SHOST orchestre chaque étape de votre location courte durée pour maximiser votre rentabilité en toute sérénité.
        </p>
      </div>

      <Services />
      <Process />

      <section
        data-header-theme="light"
        className="pt-20 pb-28 bg-surface rounded-t-[2.5rem] md:rounded-t-[4rem] -mt-10 md:-mt-16 relative z-10"
      >
        <div className="container mx-auto px-6 max-w-4xl text-left">
          <div data-reveal className="bg-white p-8 sm:p-12 rounded-3xl border border-black/10 shadow-sm space-y-10 text-[#111] leading-relaxed font-light text-base">
            <div data-reveal className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-serif text-black font-semibold">
                Ce que comprend la gestion SHOST, étape par étape
              </h2>
              <p className="leading-relaxed">
                <strong className="font-semibold text-black">Avant la première réservation.</strong> SHOST visite le logement, réalise les photos et rédige l'annonce. Les démarches obligatoires (déclaration en mairie, numéro d'enregistrement) sont préparées avec le propriétaire, conformément à la{" "}
                <a
                  href="/blog/reglementation-location-saisonniere-isere"
                  className="text-black font-medium underline underline-offset-4 hover:text-black/70 transition-colors"
                >
                  réglementation en Isère
                </a>
                .
              </p>
              <p className="leading-relaxed">
                <strong className="font-semibold text-black">Pendant chaque séjour.</strong> SHOST répond aux voyageurs avant, pendant et après leur séjour, gère les arrivées (accueil en personne ou boîte à clés sécurisée) et organise le ménage et le linge aux standards hôteliers entre deux locations. En cas de souci technique, un artisan local intervient rapidement.
              </p>
              <p className="leading-relaxed">
                <strong className="font-semibold text-black">Chaque mois.</strong> Les prix sont ajustés selon la saison et les événements de l'agglomération, et le propriétaire reçoit le détail de ses revenus.
              </p>
            </div>

            <div data-reveal data-reveal-delay="80" className="space-y-4 pt-6 border-t border-black/10">
              <h2 className="text-2xl md:text-3xl font-serif text-black font-semibold">
                Les secteurs couverts
              </h2>
              <p className="leading-relaxed">
                SHOST intervient à Grenoble et dans l'agglomération :{" "}
                <a
                  href="/conciergerie-airbnb-grenoble"
                  className="text-black font-medium underline underline-offset-4 hover:text-black/70 transition-colors"
                >
                  hyper-centre, Europole et Presqu'île
                </a>
                ,{" "}
                <a
                  href="/secteur-meylan"
                  className="text-black font-medium underline underline-offset-4 hover:text-black/70 transition-colors"
                >
                  Meylan et Inovallée
                </a>
                ,{" "}
                <a
                  href="/secteur-saint-martin-d-heres"
                  className="text-black font-medium underline underline-offset-4 hover:text-black/70 transition-colors"
                >
                  Saint-Martin-d'Hères et le campus
                </a>
                ,{" "}
                <a
                  href="/secteur-echirolles"
                  className="text-black font-medium underline underline-offset-4 hover:text-black/70 transition-colors"
                >
                  Échirolles et le sud grenoblois
                </a>
                ,{" "}
                <a
                  href="/secteur-voiron"
                  className="text-black font-medium underline underline-offset-4 hover:text-black/70 transition-colors"
                >
                  Voiron et le Pays Voironnais
                </a>{" "}
                ainsi que la{" "}
                <a
                  href="/secteur-gresivaudan"
                  className="text-black font-medium underline underline-offset-4 hover:text-black/70 transition-colors"
                >
                  vallée du Grésivaudan
                </a>
                .
              </p>
            </div>

            <div data-reveal data-reveal-delay="120" className="space-y-4 pt-6 border-t border-black/10">
              <h2 className="text-2xl md:text-3xl font-serif text-black font-semibold">
                Pour aller plus loin
              </h2>
              <ul className="list-disc pl-6 space-y-2.5 leading-relaxed">
                <li>
                  <a
                    href="/blog/combien-rapporte-un-airbnb-a-grenoble"
                    className="text-black font-medium underline underline-offset-4 hover:text-black/70 transition-colors"
                  >
                    Combien rapporte un Airbnb à Grenoble ?
                  </a>
                </li>
                <li>
                  <a
                    href="/blog/conciergerie-ou-gestion-solo"
                    className="text-black font-medium underline underline-offset-4 hover:text-black/70 transition-colors"
                  >
                    Conciergerie ou gestion en solo : comment choisir ?
                  </a>
                </li>
                <li>
                  <a
                    href="/blog/classement-meuble-de-tourisme-grenoble"
                    className="text-black font-medium underline underline-offset-4 hover:text-black/70 transition-colors"
                  >
                    Classer son meublé de tourisme : démarche et avantage fiscal
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Contact />
    </div>
  );
}
