import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  TrendingUp, Home, Building2, Sparkles,
  Check, ChevronRight, ChevronLeft, ChevronDown, Info,
  MapPin, Coins, BarChart3, ExternalLink, AlertTriangle, Calendar
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "./Logo";
import SectionFooterNav from "./SectionFooterNav";
import { useLanguage } from "@/src/context/LanguageContext";
import { cn } from "@/lib/utils";
import { MARKET, COMMUNES_RAW } from "@/src/data/marketData";

type Step = 1 | 2 | 3 | 4;
type TailleKey = "studio" | "t2" | "t3" | "t4" | "t5";
type UsageKey = "secondaire" | "principale";
type VisualKey = "centre" | "peripherie" | "montagne";

const MONTHS_FR = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sept', 'Oct', 'Nov', 'Déc'];
const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_FULL_FR = [
  'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'
];
const MONTHS_FULL_EN = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];
const DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

const TAILLE_KEYS: TailleKey[] = ["studio", "t2", "t3", "t4", "t5"];

const VISUAL_CARDS: { key: VisualKey; img: string; defaultSector: string; frLabel: string; enLabel: string }[] = [
  {
    key: "centre",
    img: "/images/sector-centre.webp",
    defaultSector: "Grenoble",
    frLabel: "Grenoble & 1re couronne",
    enLabel: "Grenoble & inner ring",
  },
  {
    key: "peripherie",
    img: "/images/sector-peripherie.webp",
    defaultSector: "Voironnais",
    frLabel: "Voironnais & Grésivaudan",
    enLabel: "Voironnais & Grésivaudan",
  },
  {
    key: "montagne",
    img: "/images/sector-montagne.webp",
    defaultSector: "Stations de montagne",
    frLabel: "Stations de montagne",
    enLabel: "Mountain resorts",
  },
];

function getVisualForSector(secteur: string | null): VisualKey | null {
  if (!secteur) return null;
  if (secteur === "Stations de montagne") return "montagne";
  if (secteur === "Voironnais" || secteur === "Grésivaudan") return "peripherie";
  return "centre";
}

function round100(n: number): number {
  return Math.round(n / 100) * 100;
}

function round1(n: number): number {
  return Math.round(n);
}

export default function RevenueEstimator() {
  const { language } = useLanguage();
  const [step, setStep] = useState<Step>(1);

  // Selection State
  const [selectedSector, setSelectedSector] = useState<string | null>(null);
  const [selectedCommuneId, setSelectedCommuneId] = useState<string | null>(null);
  const [taille, setTaille] = useState<TailleKey>("t2");
  const [maxGuests, setMaxGuests] = useState(4);
  const [usage, setUsage] = useState<UsageKey>("secondaire");
  const [showSources, setShowSources] = useState(false);

  const sectorCommunes = useMemo(() => {
    if (!selectedSector) return [];
    return COMMUNES_RAW.filter((c) => c[2] === selectedSector);
  }, [selectedSector]);

  const selectedCommune = useMemo(() => {
    if (!selectedCommuneId) return null;
    return COMMUNES_RAW.find((c) => c[0] === selectedCommuneId) || null;
  }, [selectedCommuneId]);

  const handleSelectSector = (secteur: string) => {
    setSelectedSector(secteur);
    const matches = COMMUNES_RAW.filter((c) => c[2] === secteur);
    if (matches.length > 0 && !matches.some((c) => c[0] === selectedCommuneId)) {
      setSelectedCommuneId(matches[0][0]);
    }
  };

  const results = useMemo(() => {
    if (!selectedCommune) {
      return {
        prudent: 0,
        median: 0,
        optimiste: 0,
        fraisAirbnb: 0,
        fraisShost: 0,
        net: 0,
        prixNuit: 0,
        occPct: 0,
        nuitsLouees: 0,
        netMensuel: 0,
        monthly: [] as { rev: number; occ: number }[],
        peakIndex: 0,
        lowIndex: 0,
        isSmallSample: false,
        diffPct: 0,
      };
    }

    const [, , , profilCode, annonces, occCommune, prixCommune, revenuCommune] = selectedCommune;
    const profil = profilCode === "m" ? "montagne" : "ville";
    const t = MARKET.tailles[profil][taille];
    const s = MARKET.saisonnalite[profil];

    const prixNuit = prixCommune * t.prix;
    const occ = Math.min(occCommune * t.occ, 0.9);
    const facteurDispo =
      profil === "montagne" && prixCommune * occCommune * 365 > 0
        ? Math.min(1, revenuCommune / (prixCommune * occCommune * 365))
        : 1;

    let monthly = DAYS.map((days, i) => ({
      rev: prixNuit * occ * days * s[i] * facteurDispo,
      occ: Math.min(occ * s[i] * facteurDispo, 0.95),
    }));

    let nuitsLouees = DAYS.reduce((acc, days, i) => acc + occ * days * s[i] * facteurDispo, 0);
    if (usage === "principale" && nuitsLouees > MARKET.residencePrincipaleNuitsMax) {
      const factor = MARKET.residencePrincipaleNuitsMax / nuitsLouees;
      monthly = monthly.map((m) => ({
        rev: m.rev * factor,
        occ: Math.min(m.occ * factor, 0.95),
      }));
      nuitsLouees = MARKET.residencePrincipaleNuitsMax;
    }

    const brutAnnuel = monthly.reduce((acc, m) => acc + m.rev, 0);
    const isSmallSample = annonces < 25;

    let prudent = brutAnnuel * MARKET.fourchette.bas;
    const median = brutAnnuel;
    let optimiste = brutAnnuel * MARKET.fourchette.haut;

    if (isSmallSample) {
      prudent *= 0.9;
      optimiste *= 1.1;
    }

    const fraisAirbnb = median * MARKET.fraisAirbnb.taux * (1 + MARKET.fraisAirbnb.tva);
    const fraisShost = median * 0.20;
    const net = median - fraisAirbnb - fraisShost;

    let peakIndex = 0;
    let lowIndex = 0;
    monthly.forEach((m, i) => {
      if (m.rev > monthly[peakIndex].rev) peakIndex = i;
      if (m.rev < monthly[lowIndex].rev) lowIndex = i;
    });

    const diffPct = revenuCommune > 0 ? Math.round(((median - revenuCommune) / revenuCommune) * 100) : 0;

    return {
      prudent,
      median,
      optimiste,
      fraisAirbnb,
      fraisShost,
      net,
      prixNuit,
      occPct: Math.round(occ * 100),
      nuitsLouees: Math.round(nuitsLouees),
      netMensuel: net / 12,
      monthly,
      peakIndex,
      lowIndex,
      isSmallSample,
      diffPct,
    };
  }, [selectedCommune, taille, usage]);

  const formatCurrency = (n: number) =>
    new Intl.NumberFormat(language === "fr" ? "fr-FR" : "en-US", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 0,
    }).format(n);

  const reset = () => {
    setStep(1);
    setSelectedSector(null);
    setSelectedCommuneId(null);
    setTaille("t2");
    setMaxGuests(4);
    setUsage("secondaire");
    setShowSources(false);
  };

  const months = language === "fr" ? MONTHS_FR : MONTHS_EN;
  const monthsFull = language === "fr" ? MONTHS_FULL_FR : MONTHS_FULL_EN;
  const activeVisual = getVisualForSector(selectedSector);

  const getTailleLabel = (key: TailleKey) => {
    if (language === "fr") {
      switch (key) {
        case "studio": return { title: "Studio", sub: "1 pièce" };
        case "t2": return { title: "T2", sub: "1 chambre" };
        case "t3": return { title: "T3", sub: "2 chambres" };
        case "t4": return { title: "T4", sub: "3 chambres" };
        case "t5": return { title: "T5 et +", sub: "4 chambres et +" };
      }
    }
    switch (key) {
      case "studio": return { title: "Studio", sub: "1 room" };
      case "t2": return { title: "T2", sub: "1 bedroom" };
      case "t3": return { title: "T3", sub: "2 bedrooms" };
      case "t4": return { title: "T4", sub: "3 bedrooms" };
      case "t5": return { title: "T5+", sub: "4+ bedrooms" };
    }
  };

  const getSectorDisplay = (sector: string) => {
    if (language === "fr") return sector;
    switch (sector) {
      case "Grenoble": return "Grenoble";
      case "Nord-Est (Meylan, La Tronche, Corenc…)": return "North-East (Meylan, La Tronche, Corenc…)";
      case "Est (Saint-Martin-d'Hères, Gières…)": return "East (Saint-Martin-d'Hères, Gières…)";
      case "Sud (Échirolles, Eybens, Pont-de-Claix…)": return "South (Échirolles, Eybens, Pont-de-Claix…)";
      case "Ouest (Fontaine, Seyssinet, Sassenage…)": return "West (Fontaine, Seyssinet, Sassenage…)";
      case "Voironnais": return "Voironnais";
      case "Grésivaudan": return "Grésivaudan";
      case "Stations de montagne": return "Mountain resorts";
      default: return sector;
    }
  };

  const maxMonthlyRev = useMemo(() => {
    if (results.monthly.length === 0) return 1;
    return Math.max(...results.monthly.map((m) => m.rev), 1);
  }, [results.monthly]);

  return (
    <section
      id="estimateur"
      data-header-theme="light"
      className="py-32 bg-[#F8F9FA] text-primary relative rounded-t-[2.5rem] md:rounded-t-[4rem] -mt-10 md:-mt-16 z-10 scroll-mt-24 md:scroll-mt-28"
    >
      {/* Éléments décoratifs d'arrière-plan */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-50">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-accent/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-accent/5 blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div data-reveal className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-serif italic mb-6">
              {language === "fr" ? "Estimez vos revenus" : "Estimate your revenue"}
            </h2>
            <p className="text-primary/75 font-light text-lg">
              {language === "fr"
                ? "Découvrez le potentiel locatif de votre bien grâce à notre algorithme basé sur les données réelles du marché grenoblois."
                : "Discover your property's rental potential with our algorithm based on real Grenoble market data."}
            </p>
            <div
              data-reveal
              data-reveal-delay="80"
              className="anim-card mt-8 p-6 md:p-8 bg-neutral-100 border border-black/15 rounded-2xl max-w-2xl mx-auto flex flex-col md:flex-row items-center md:justify-between text-left gap-6 shadow-md"
            >
              <div className="space-y-2 flex-grow">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-accent shrink-0" />
                  {language === "fr" ? "PROJECTION AUTOMATISÉE VS RÉALITÉ DE TERRAIN" : "AUTOMATED ESTIMATION VS REAL MARKET DATA"}
                </p>
                <p className="text-sm font-light text-primary leading-relaxed">
                  {language === "fr"
                    ? "Le simulateur donne un ordre de grandeur. Pour une estimation adaptée à votre bien (surface, quartier, équipement), demandez une analyse personnalisée gratuite."
                    : "The simulator gives an order of magnitude. For an estimate tailored to your property (area, neighborhood, amenities), request a free personalized analysis."}
                </p>
              </div>
              <a
                href="#contact"
                className="anim-btn bg-primary hover:bg-accent text-white hover:text-primary border border-primary/20 hover:border-accent font-bold px-6 py-4.5 text-[10px] uppercase tracking-widest transition-all duration-300 rounded-lg shrink-0 w-full md:w-auto text-center"
              >
                {language === "fr" ? "Contacter SHOST" : "Contact SHOST"}
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto bg-white border-2 border-primary/10 shadow-2xl flex flex-col lg:flex-row min-h-[750px] rounded-2xl overflow-hidden font-light">

          {/* Côté gauche : Progression & Info */}
          <div className="lg:w-1/3 bg-primary p-12 flex flex-col justify-between relative overflow-hidden text-white">
            {/* Arrière-plan architecture alpine moderne */}
            <div className="absolute inset-0 z-0 opacity-35 transition-transform duration-[10s] hover:scale-110 font-light">
              <img
                src="/images/estimator-bg.webp"
                alt="Propriété moderne"
                width={640}
                height={427}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/60" />
              <div className="absolute inset-0 bg-gradient-to-b from-primary/95 via-primary/80 to-primary/95" />
            </div>

            <div className="relative z-10">
              <div className="mb-12">
                <Logo light className="w-44" />
              </div>

              <div className="mb-12">
                <h3 className="text-3xl font-serif italic mb-4 text-white leading-tight">
                  {language === "fr" ? "Estimez votre" : "Estimate your"} <br />
                  <span className="not-italic text-accent font-sans font-bold uppercase tracking-tighter text-4xl">Revenu</span>
                </h3>
                <div className="h-1 w-12 bg-accent/50" />
              </div>

              <div className="space-y-8 mt-16 font-light">
                {[1, 2, 3, 4].map((s) => (
                  <div key={s} className="flex items-center gap-6">
                    <div
                      className={cn(
                        "w-10 h-10 rounded-full border flex items-center justify-center text-sm transition-all duration-500",
                        step === s
                          ? "bg-accent border-accent text-primary scale-110 shadow-lg font-bold"
                          : step > s
                            ? "bg-white/20 border-white/60 text-white"
                            : "border-white/40 text-white/85"
                      )}
                    >
                      {step > s ? <Check className="w-5 h-5" /> : s}
                    </div>
                    <div className="flex-1">
                      <p
                        className={cn(
                          "text-[10px] uppercase tracking-[0.2em] font-normal transition-colors",
                          step === s ? "text-accent font-bold" : "text-white/90"
                        )}
                      >
                        {s === 1
                          ? language === "fr" ? "Secteur" : "Sector"
                          : s === 2
                            ? language === "fr" ? "Logement" : "Property"
                            : s === 3
                              ? language === "fr" ? "Utilisation" : "Usage"
                              : language === "fr" ? "Revenus" : "Revenue"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-10 border-t border-white/20 opacity-90 text-[10px] uppercase tracking-widest leading-loose font-medium text-white">
              <p>© 2026 SHOST Conciergerie</p>
              <p>{language === "fr" ? "Expertise Marché Isérois" : "Isère Market Expertise"}</p>
            </div>
          </div>

          {/* Côté droit : Étapes interactives */}
          <div className="flex-1 p-8 lg:p-16 flex flex-col justify-center relative bg-white text-primary">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={false}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div>
                    <h3 className="text-3xl font-serif mb-4 italic text-[#111]">
                      {language === "fr" ? "Secteur" : "Sector"}
                    </h3>
                    <p className="text-[#111] text-sm font-normal mb-6 leading-relaxed">
                      {language === "fr"
                        ? "Choisissez votre secteur puis votre commune pour consulter les moyennes réelles du marché local."
                        : "Select your sector and municipality to view real local market averages."}
                    </p>

                    <div className="bg-neutral-100 border border-black/15 p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex gap-3 items-start text-left">
                        <Sparkles className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <p className="text-xs font-bold uppercase tracking-wider text-[#111]">
                            {language === "fr" ? "Vous préférez un accompagnement humain d'exception ?" : "Prefer exceptional service and support?"}
                          </p>
                          <p className="text-xs text-[#111] font-normal leading-relaxed">
                            {language === "fr"
                              ? "Évitez les estimations algorithmiques standards. Obtenez une étude de revenus approfondie et gratuite réalisée par SHOST."
                              : "Skip standard algorithm guesswork. Secure an in-depth, complimentary study by SHOST."}
                          </p>
                        </div>
                      </div>
                      <a
                        href="#contact"
                        className="text-xs font-bold text-accent hover:text-[#111] transition-colors uppercase tracking-widest inline-flex items-center gap-1.5 self-center sm:self-auto shrink-0"
                      >
                        {language === "fr" ? "Discuter avec nous" : "Speak with us"} <ChevronRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* 3 images décoratives existantes */}
                  <div className="grid grid-cols-3 gap-4" aria-hidden="true">
                    {VISUAL_CARDS.map((card) => {
                      const isActive = activeVisual === card.key;
                      return (
                        <button
                          key={card.key}
                          type="button"
                          tabIndex={-1}
                          onClick={() => handleSelectSector(card.defaultSector)}
                          className={cn(
                            "flex flex-col border-2 transition-all duration-300 rounded-2xl overflow-hidden text-left cursor-pointer",
                            isActive
                              ? "border-primary shadow-md"
                              : "border-black/5 opacity-75 hover:opacity-100"
                          )}
                        >
                          <div className="h-24 sm:h-28 w-full relative overflow-hidden">
                            <img
                              src={card.img}
                              alt=""
                              width={480}
                              height={320}
                              loading="lazy"
                              decoding="async"
                              className={cn(
                                "w-full h-full object-cover transition-transform duration-500",
                                isActive ? "scale-105" : "scale-100"
                              )}
                            />
                            <div className={cn("absolute inset-0 transition-colors", isActive ? "bg-black/15" : "bg-black/35")} />
                          </div>
                          <div
                            className={cn(
                              "px-2 py-2.5 text-center border-t transition-colors",
                              isActive ? "bg-primary text-white border-primary" : "bg-white text-primary border-black/5"
                            )}
                          >
                            <span className="text-[10px] font-bold uppercase tracking-wider leading-tight block">
                              {language === "fr" ? card.frLabel : card.enLabel}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Choix du secteur */}
                  <div className="space-y-3">
                    <p className="text-xs font-bold uppercase tracking-widest text-[#111] flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-accent" />
                      {language === "fr" ? "1. Sélectionnez un secteur" : "1. Select a sector"}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {MARKET.secteurs.map((secteur) => {
                        const isSelected = selectedSector === secteur;
                        return (
                          <button
                            key={secteur}
                            type="button"
                            onClick={() => handleSelectSector(secteur)}
                            className={cn(
                              "px-4 py-3 border rounded-xl text-left text-xs font-semibold transition-all flex items-center justify-between gap-2 cursor-pointer",
                              isSelected
                                ? "bg-primary text-white border-primary shadow-md"
                                : "bg-white text-[#111] border-black/10 hover:border-black/30 hover:bg-slate-50"
                            )}
                          >
                            <span>{getSectorDisplay(secteur)}</span>
                            {isSelected && <Check className="w-4 h-4 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Choix de la commune */}
                  {selectedSector && (
                    <div className="space-y-3">
                      <label
                        htmlFor="estimator-commune"
                        className="text-xs font-bold uppercase tracking-widest text-[#111] block"
                      >
                        {language === "fr" ? "2. Sélectionnez votre commune" : "2. Select your municipality"}
                      </label>
                      <select
                        id="estimator-commune"
                        value={selectedCommuneId || ""}
                        onChange={(e) => setSelectedCommuneId(e.target.value)}
                        className="w-full px-4 py-3.5 bg-white border border-black/20 rounded-xl text-sm font-medium text-[#111] focus:outline-none focus:border-primary"
                      >
                        {sectorCommunes.map((c) => (
                          <option key={c[0]} value={c[0]}>
                            {c[1]} ({c[4]} {language === "fr" ? "annonces" : "listings"})
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {/* Bloc "Votre marché" sous la commune choisie */}
                  {selectedCommune && (
                    <div className="bg-slate-50 border border-black/10 p-6 rounded-2xl space-y-4">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <p className="text-xs font-bold uppercase tracking-widest text-[#111] flex items-center gap-2">
                          <BarChart3 className="w-4 h-4 text-accent" />
                          {language === "fr" ? `Votre marché — ${selectedCommune[1]}` : `Your market — ${selectedCommune[1]}`}
                        </p>
                        {selectedCommune[4] < 25 && (
                          <span className="text-[11px] font-medium text-[#111] bg-neutral-200 px-2.5 py-1 rounded-md inline-flex items-center gap-1.5">
                            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                            {language === "fr" ? "Moins de 25 annonces" : "Fewer than 25 listings"}
                          </span>
                        )}
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <div className="bg-white border border-black/10 p-3.5 rounded-xl text-center">
                          <p className="text-[10px] uppercase tracking-wider text-[#111]/75 font-bold mb-1">
                            {language === "fr" ? "Annonces actives" : "Active listings"}
                          </p>
                          <p className="text-lg font-bold text-[#111]">{selectedCommune[4]}</p>
                        </div>
                        <div className="bg-white border border-black/10 p-3.5 rounded-xl text-center">
                          <p className="text-[10px] uppercase tracking-wider text-[#111]/75 font-bold mb-1">
                            {language === "fr" ? "Occupation moy." : "Avg. occupancy"}
                          </p>
                          <p className="text-lg font-bold text-[#111]">{Math.round(selectedCommune[5] * 100)}%</p>
                        </div>
                        <div className="bg-white border border-black/10 p-3.5 rounded-xl text-center">
                          <p className="text-[10px] uppercase tracking-wider text-[#111]/75 font-bold mb-1">
                            {language === "fr" ? "Prix moyen / nuit" : "Avg. night rate"}
                          </p>
                          <p className="text-lg font-bold text-[#111]">{round1(selectedCommune[6])} €</p>
                        </div>
                        <div className="bg-white border border-black/10 p-3.5 rounded-xl text-center">
                          <p className="text-[10px] uppercase tracking-wider text-[#111]/75 font-bold mb-1">
                            {language === "fr" ? "Revenu annuel moy." : "Avg. annual rev."}
                          </p>
                          <p className="text-lg font-bold text-[#111]">{formatCurrency(round100(selectedCommune[7]))}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-end pt-4">
                    <Button
                      disabled={!selectedCommune}
                      onClick={() => setStep(2)}
                      className={cn(
                        "transition-all font-light tracking-widest uppercase text-[10px] px-12",
                        !selectedCommune ? "bg-primary/10 text-primary/70 cursor-not-allowed" : "bg-primary text-white hover:bg-black"
                      )}
                    >
                      {language === "fr" ? "Suivant" : "Next"} <ChevronRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-10"
                >
                  <div>
                    <h3 className="text-3xl font-serif mb-4 italic text-[#111]">
                      {language === "fr" ? "Logement" : "Property"}
                    </h3>
                    <p className="text-[#111] text-sm font-normal">
                      {language === "fr"
                        ? "Indiquez la taille de votre logement pour ajuster l'estimation aux données locales."
                        : "Select your property size to adjust the estimate using local market data."}
                    </p>
                  </div>

                  <div className="space-y-8">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                      {TAILLE_KEYS.map((key) => {
                        const label = getTailleLabel(key);
                        const isSelected = taille === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setTaille(key)}
                            className={cn(
                              "py-6 px-3 border flex flex-col items-center justify-center gap-2 transition-all rounded-xl cursor-pointer",
                              isSelected
                                ? "bg-primary border-primary text-white shadow-lg"
                                : "bg-white border-black/10 text-[#111] hover:border-black/30 hover:bg-slate-50"
                            )}
                          >
                            <span className="text-base font-serif font-semibold">{label.title}</span>
                            <span className={cn("text-[10px] font-bold uppercase tracking-wider text-center", isSelected ? "text-white/85" : "text-[#111]/75")}>
                              {label.sub}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="space-y-6 bg-slate-50/50 p-8 rounded-2xl border border-black/5 shadow-sm">
                      <div className="flex justify-between items-center text-xs uppercase tracking-widest font-bold gap-4">
                        <div>
                          <span className="text-[#111] block">
                            {language === "fr" ? "Capacité voyageurs" : "Guest Capacity"}
                          </span>
                          <span className="text-[10px] font-normal normal-case tracking-normal text-[#111]/70">
                            {language === "fr" ? "Informatif, non pris en compte dans le calcul" : "For information only, not used in the calculation"}
                          </span>
                        </div>
                        <span className="bg-primary text-white w-10 h-10 flex items-center justify-center rounded-xl text-sm shadow-lg font-bold shrink-0">
                          {maxGuests}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="12"
                        value={maxGuests}
                        step="1"
                        onChange={(e) => setMaxGuests(parseInt(e.target.value, 10))}
                        className="w-full h-2 bg-black/10 rounded-full appearance-none cursor-pointer accent-primary"
                      />
                      <div className="flex justify-between text-[10px] text-[#111] uppercase font-bold px-1">
                        <span>1</span>
                        <span>12</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between pt-8">
                    <Button variant="outline" onClick={() => setStep(1)} className="border-black/20 text-[#111] hover:bg-black/5 font-semibold tracking-widest uppercase text-[10px]">
                      <ChevronLeft className="mr-2 w-4 h-4" /> {language === "fr" ? "Précédent" : "Back"}
                    </Button>
                    <Button onClick={() => setStep(3)} className="bg-primary text-white hover:bg-black px-12 transition-all font-semibold tracking-widest uppercase text-[10px]">
                      {language === "fr" ? "Suivant" : "Next"} <ChevronRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-10"
                >
                  <div>
                    <h3 className="text-3xl font-serif mb-4 italic text-[#111]">
                      {language === "fr" ? "Utilisation" : "Usage"}
                    </h3>
                    <p className="text-[#111] text-sm font-normal">
                      {language === "fr"
                        ? "Précisez le statut de votre logement afin d'appliquer le plafond légal de location si nécessaire."
                        : "Specify your property's status so the legal night cap can be applied when required."}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    <button
                      type="button"
                      onClick={() => setUsage("secondaire")}
                      className={cn(
                        "p-6 border rounded-2xl text-left transition-all flex items-start gap-4 cursor-pointer",
                        usage === "secondaire"
                          ? "bg-primary border-primary text-white shadow-lg"
                          : "bg-white border-black/10 text-[#111] hover:border-black/30 hover:bg-slate-50"
                      )}
                    >
                      <Building2 className={cn("w-6 h-6 shrink-0 mt-0.5", usage === "secondaire" ? "text-white" : "text-[#111]")} strokeWidth={1.5} />
                      <div className="flex-1">
                        <span className="text-sm font-bold block leading-snug">
                          {language === "fr"
                            ? "Résidence secondaire ou investissement locatif (loué toute l'année)"
                            : "Second home or rental investment (rented year-round)"}
                        </span>
                      </div>
                      {usage === "secondaire" && <Check className="w-5 h-5 shrink-0 mt-0.5" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => setUsage("principale")}
                      className={cn(
                        "p-6 border rounded-2xl text-left transition-all flex items-start gap-4 cursor-pointer",
                        usage === "principale"
                          ? "bg-primary border-primary text-white shadow-lg"
                          : "bg-white border-black/10 text-[#111] hover:border-black/30 hover:bg-slate-50"
                      )}
                    >
                      <Home className={cn("w-6 h-6 shrink-0 mt-0.5", usage === "principale" ? "text-white" : "text-[#111]")} strokeWidth={1.5} />
                      <div className="flex-1">
                        <span className="text-sm font-bold block leading-snug">
                          {language === "fr"
                            ? "Résidence principale (120 nuits maximum par an)"
                            : "Primary residence (120 nights maximum per year)"}
                        </span>
                      </div>
                      {usage === "principale" && <Check className="w-5 h-5 shrink-0 mt-0.5" />}
                    </button>
                  </div>

                  <div className="flex justify-between pt-8">
                    <Button variant="outline" onClick={() => setStep(2)} className="border-primary/20 text-primary hover:bg-primary/5 font-light tracking-widest uppercase text-[10px]">
                      <ChevronLeft className="mr-2 w-4 h-4" /> {language === "fr" ? "Précédent" : "Back"}
                    </Button>
                    <Button onClick={() => setStep(4)} className="bg-primary text-white hover:bg-black px-12 transition-all font-light tracking-widest uppercase text-[10px]">
                      {language === "fr" ? "Résultats" : "Results"} <ChevronRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {step === 4 && selectedCommune && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6"
                >
                  {results.isSmallSample && (
                    <div className="bg-neutral-100 border border-black/15 p-4 rounded-xl flex items-start gap-3">
                      <AlertTriangle className="w-4 h-4 text-[#111] shrink-0 mt-0.5" />
                      <p className="text-xs font-medium text-[#111]">
                        {language === "fr"
                          ? "Échantillon réduit (moins de 25 annonces actives) : estimation moins précise"
                          : "Small sample (fewer than 25 active listings): less precise estimate"}
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-slate-50 border border-black/10 p-8 rounded-xl">
                      <div className="flex items-center gap-3 text-[#111] text-[11px] uppercase tracking-widest mb-4 font-bold">
                        <TrendingUp size={14} className="text-[#111]" />
                        {language === "fr" ? "Revenu brut estimé" : "Estimated gross revenue"}
                      </div>
                      <div className="text-4xl font-serif text-[#111] font-semibold">
                        {formatCurrency(round100(results.median))}
                      </div>
                      <p className="text-xs text-[#111] mt-2 font-medium">
                        {language === "fr"
                          ? `Fourchette : ${formatCurrency(round100(results.prudent))} – ${formatCurrency(round100(results.optimiste))}`
                          : `Range: ${formatCurrency(round100(results.prudent))} – ${formatCurrency(round100(results.optimiste))}`}
                      </p>
                    </div>

                    <div className="bg-accent text-primary p-8 relative overflow-hidden rounded-xl shadow-xl border border-black/10">
                      <div className="flex items-center gap-3 text-primary text-[11px] uppercase tracking-widest mb-4 font-extrabold">
                        <Coins size={14} />
                        {language === "fr" ? "Net propriétaire" : "Owner Net"}
                      </div>
                      <div className="text-4xl font-serif font-semibold text-primary">
                        {formatCurrency(round100(results.net))}
                      </div>
                      <p className="text-xs text-primary mt-2 font-medium leading-relaxed">
                        {language === "fr"
                          ? "Après frais Airbnb (15,5 % + TVA) et honoraires SHOST, avant ménage, charges du logement et impôts"
                          : "After Airbnb fees (15.5% + VAT) and SHOST fees, before cleaning, property expenses, and taxes"}
                      </p>
                      <Sparkles className="absolute -bottom-2 -right-2 w-20 h-20 opacity-15 text-primary" />
                    </div>
                  </div>

                  {/* 4 petites cartes */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-slate-50 border border-black/10 p-5 text-center rounded-xl">
                      <p className="text-[10px] text-[#111] uppercase tracking-widest mb-2 font-bold">
                        {language === "fr" ? "Taux d'occupation estimé" : "Estimated occupancy"}
                      </p>
                      <p className="text-xl font-bold text-[#111]">{results.occPct}%</p>
                    </div>
                    <div className="bg-slate-50 border border-black/10 p-5 text-center rounded-xl">
                      <p className="text-[10px] text-[#111] uppercase tracking-widest mb-2 font-bold">
                        {language === "fr" ? "Prix moyen par nuit" : "Average nightly rate"}
                      </p>
                      <p className="text-xl font-bold text-[#111]">{round1(results.prixNuit)} €</p>
                    </div>
                    <div className="bg-slate-50 border border-black/10 p-5 text-center rounded-xl">
                      <p className="text-[10px] text-[#111] uppercase tracking-widest mb-2 font-bold">
                        {language === "fr" ? "Nuits louées par an" : "Booked nights / year"}
                      </p>
                      <p className="text-xl font-bold text-[#111]">{results.nuitsLouees}</p>
                    </div>
                    <div className="bg-neutral-100 border border-black/15 p-5 text-center rounded-xl">
                      <p className="text-[10px] text-[#111] uppercase tracking-widest mb-2 font-bold">
                        {language === "fr" ? "Net mensuel moyen" : "Avg. monthly net"}
                      </p>
                      <p className="text-xl font-bold text-black">{formatCurrency(round100(results.netMensuel))}</p>
                    </div>
                  </div>

                  {/* Graphique mensuel */}
                  <div className="bg-slate-50 border border-black/10 p-8 rounded-xl">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-8">
                      <p className="text-xs uppercase tracking-widest font-bold text-[#111] flex items-center gap-2">
                        <BarChart3 size={14} />
                        {language === "fr" ? "Saisonnalité des revenus" : "Revenue seasonality"}
                      </p>
                      <p className="text-xs text-[#111] font-medium flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 shrink-0" />
                        {language === "fr"
                          ? `Mois le plus fort : ${monthsFull[results.peakIndex]} – mois le plus faible : ${monthsFull[results.lowIndex]}`
                          : `Strongest month: ${monthsFull[results.peakIndex]} – lowest month: ${monthsFull[results.lowIndex]}`}
                      </p>
                    </div>
                    <div className="flex items-end gap-1.5 h-36 pb-6">
                      {results.monthly.map((m, i) => {
                        const heightPct = Math.max((m.rev / maxMonthlyRev) * 100, 4);
                        const isPeak = i === results.peakIndex;
                        return (
                          <div key={i} className="flex-1 h-full flex flex-col justify-end items-center relative group">
                            <div className="hidden group-hover:flex flex-col items-center absolute -top-11 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] px-2 py-1 rounded shadow-md whitespace-nowrap z-20 pointer-events-none">
                              <span className="font-bold">{formatCurrency(round100(m.rev))}</span>
                              <span>{Math.round(m.occ * 100)}%</span>
                            </div>
                            <motion.div
                              initial={{ height: 0 }}
                              animate={{ height: `${heightPct}%` }}
                              className={cn(
                                "w-full transition-colors rounded-t-sm",
                                isPeak
                                  ? "bg-[#c5a059]"
                                  : heightPct > 65
                                    ? "bg-primary/80"
                                    : "bg-primary/35"
                              )}
                            />
                            <span className={cn(
                              "absolute -bottom-6 left-1/2 -translate-x-1/2 text-[9px] uppercase font-bold",
                              isPeak ? "text-[#111]" : "text-[#111]/75"
                            )}>
                              {months[i]}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Bloc "Votre marché" */}
                  <div className="bg-slate-50 border border-black/10 p-6 rounded-xl space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <p className="text-xs font-bold uppercase tracking-widest text-[#111] flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-accent" />
                        {language === "fr" ? `Votre marché — ${selectedCommune[1]}` : `Your market — ${selectedCommune[1]}`}
                      </p>
                      <span className="text-xs font-bold text-[#111] bg-white border border-black/15 px-3 py-1 rounded-lg">
                        {language === "fr"
                          ? `Votre estimation vs revenu moyen de la commune : ${results.diffPct >= 0 ? "+" : ""}${results.diffPct} %`
                          : `Your estimate vs municipality average: ${results.diffPct >= 0 ? "+" : ""}${results.diffPct}%`}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
                      <div className="bg-white border border-black/10 p-3.5 rounded-lg">
                        <p className="text-[10px] uppercase tracking-wider text-[#111]/75 font-bold mb-1">
                          {language === "fr" ? "Annonces actives" : "Active listings"}
                        </p>
                        <p className="text-base font-bold text-[#111]">{selectedCommune[4]}</p>
                      </div>
                      <div className="bg-white border border-black/10 p-3.5 rounded-lg">
                        <p className="text-[10px] uppercase tracking-wider text-[#111]/75 font-bold mb-1">
                          {language === "fr" ? "Occupation marché" : "Market occupancy"}
                        </p>
                        <p className="text-base font-bold text-[#111]">{Math.round(selectedCommune[5] * 100)}%</p>
                      </div>
                      <div className="bg-white border border-black/10 p-3.5 rounded-lg">
                        <p className="text-[10px] uppercase tracking-wider text-[#111]/75 font-bold mb-1">
                          {language === "fr" ? "Prix moyen marché" : "Market avg. rate"}
                        </p>
                        <p className="text-base font-bold text-[#111]">{round1(selectedCommune[6])} €</p>
                      </div>
                      <div className="bg-white border border-black/10 p-3.5 rounded-lg">
                        <p className="text-[10px] uppercase tracking-wider text-[#111]/75 font-bold mb-1">
                          {language === "fr" ? "Revenu moyen annonce" : "Avg. listing revenue"}
                        </p>
                        <p className="text-base font-bold text-[#111]">{formatCurrency(round100(selectedCommune[7]))}</p>
                      </div>
                    </div>
                  </div>

                  {/* Bloc repliable "Sources et méthode" */}
                  <div className="border border-black/10 rounded-xl overflow-hidden bg-white">
                    <button
                      type="button"
                      onClick={() => setShowSources((prev) => !prev)}
                      aria-expanded={showSources}
                      className="w-full px-6 py-4 flex items-center justify-between text-left text-xs font-bold uppercase tracking-widest text-[#111] hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <Info className="w-4 h-4 text-accent" />
                        {language === "fr" ? "Sources et méthode" : "Sources and methodology"}
                      </span>
                      <ChevronDown className={cn("w-4 h-4 transition-transform duration-200", showSources ? "rotate-180" : "")} />
                    </button>
                    {showSources && (
                      <div className="px-6 pb-6 pt-2 border-t border-black/10 space-y-3 text-xs text-[#111] leading-relaxed font-normal">
                        <p className="font-semibold">
                          {language === "fr"
                            ? `Données mises à jour le 20 décembre 2026 – période : ${MARKET.periode}`
                            : `Data updated on December 20, 2026 – period: ${MARKET.periode}`}
                        </p>
                        <ul className="space-y-2 list-disc pl-5">
                          {MARKET.sources.map((src) => (
                            <li key={src.nom}>
                              <span className="font-semibold">{src.nom}</span> : {src.detail}{" "}
                              <a
                                href={src.url}
                                rel="nofollow noopener"
                                target="_blank"
                                className="inline-flex items-center gap-1 underline font-medium hover:opacity-75"
                              >
                                {language === "fr" ? "Source" : "Source"}
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </li>
                          ))}
                        </ul>
                        <p>{MARKET.fraisAirbnb.detail}.</p>
                        <p>{MARKET.fourchette.detail}.</p>
                        <p>
                          {language === "fr"
                            ? "Stations de montagne : estimation recalée sur le revenu moyen réellement observé dans la station, car une partie des logements ferme hors saison."
                            : "Mountain resorts: estimate calibrated to the actual average revenue observed in the resort, as some properties close off-season."}
                        </p>
                        <p className="italic pt-1">
                          {language === "fr"
                            ? "Estimation indicative à partir des moyennes du marché, qui ne remplace pas une étude personnalisée."
                            : "Indicative estimate based on market averages; does not replace a personalized study."}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Bloc existant vers #contact */}
                  <div className="bg-stone-50 border border-black/10 p-6 rounded-xl flex gap-4 items-start">
                    <Info className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#111]">
                        {language === "fr" ? "Obtenir une estimation personnalisée" : "Get a personalized estimate"}
                      </p>
                      <p className="text-xs text-[#111] leading-relaxed font-normal text-left">
                        {language === "fr"
                          ? "Cet outil fournit une projection algorithmique générale. Pour obtenir une étude personnalisée, beaucoup plus poussée, réaliste et adaptée à l'état précis, à l'orientation et au cachet de votre bien, SHOST vous recommande vivement de faire réaliser une estimation physique ou sur dossier par la conciergerie."
                          : "This tool provides a general algorithmic projection. To obtain a highly advanced, realistic study specific to your property's precise condition, orientation, and unique charm, SHOST strongly recommends requesting a customized valuation by the concierge service."}
                      </p>
                      <div className="pt-2 text-left">
                        <a
                          href="#contact"
                          className="text-xs font-bold text-accent hover:text-black transition-colors uppercase tracking-widest inline-flex items-center gap-1.5"
                        >
                          {language === "fr" ? "Demander mon estimation gratuite" : "Request my free estimate"} <ChevronRight className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between pt-4">
                    <Button variant="outline" onClick={() => setStep(3)} className="border-primary/20 text-primary hover:bg-primary/5 font-light tracking-widest uppercase text-[10px]">
                      <ChevronLeft className="mr-2 w-4 h-4" /> {language === "fr" ? "Modifier" : "Edit"}
                    </Button>
                    <Button onClick={reset} className="bg-primary text-white hover:bg-black px-8 transition-all font-light tracking-widest uppercase text-[10px]">
                      {language === "fr" ? "Nouvelle estimation" : "New Estimate"}
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <SectionFooterNav
          prevId="honoraires"
          prevLabel="Tarifs & Honoraires"
          nextId="processus"
          nextLabel="Notre Processus"
          theme="light"
        />
      </div>
    </section>
  );
}
