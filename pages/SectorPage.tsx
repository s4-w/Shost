import React from "react";
import { SECTORS_DATA } from "@/src/data/sectorsData";
import Contact from "@/components/Contact";
import {
  MapPin,
  Users,
  CheckCircle,
  ArrowRight,
  Phone,
  Sparkles,
  FileText,
  Lightbulb,
  HelpCircle,
  Building2,
} from "lucide-react";

function renderFormattedText(text: string) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const href = linkMatch[2];
      const isExternal = href.startsWith("http://") || href.startsWith("https://");
      return (
        <a
          key={idx}
          href={href}
          {...(isExternal ? { target: "_blank", rel: "noopener" } : {})}
          className="text-accent hover:underline font-medium"
        >
          {linkMatch[1]}
        </a>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-primary">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export default function SectorPage({ slug }: { slug: string }) {
  const sector = SECTORS_DATA[slug] || SECTORS_DATA["conciergerie-airbnb-grenoble"];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: sector.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div data-header-theme="light" className="pt-28 md:pt-32 pb-16 bg-surface">
      {/* Schema.org FAQPage JSON-LD (exact 3 questions & answers) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Sector Hero Header */}
      <div className="container mx-auto px-6 max-w-5xl text-left mb-14">
        <div className="flex items-center gap-2 text-accent uppercase tracking-[0.3em] text-xs font-bold mb-3">
          <MapPin className="w-4 h-4" />
          <span>Secteur Isère · {sector.postalCode}</span>
        </div>

        {/* Single H1 for the page */}
        <h1 className="hero-h1-enter text-3xl md:text-5xl font-serif text-primary mb-6 leading-tight">
          {sector.h1}
        </h1>

        <p className="hero-p-enter text-primary/80 text-base md:text-lg font-light leading-relaxed max-w-3xl mb-8">
          {renderFormattedText(sector.intro)}
        </p>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-4 items-center">
          <a
            href="/#estimateur"
            data-magnetic-btn
            className="anim-btn bg-primary hover:bg-black text-white px-7 py-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md"
          >
            Estimer mes revenus
          </a>
          <a
            href="tel:0626290649"
            className="anim-btn border border-primary/20 hover:border-accent text-primary px-6 py-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2"
          >
            <Phone className="w-4 h-4 text-accent" />
            <span>06 26 29 06 49</span>
          </a>
        </div>
      </div>

      {/* 3 Badges Row */}
      <div className="container mx-auto px-6 max-w-5xl mb-16">
        <div data-reveal-stagger className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {sector.badges.map((badge, i) => (
            <div key={i} data-reveal data-tilt-card className="anim-card bg-white p-6 rounded-2xl border border-primary/10 shadow-sm flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-accent shrink-0" />
              <p className="text-base sm:text-lg font-serif text-primary leading-snug">{badge}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Why Rent Short-Term Section */}
      <div className="container mx-auto px-6 max-w-5xl mb-14 text-left">
        <div data-reveal className="bg-white p-8 sm:p-10 rounded-3xl border border-primary/10 shadow-sm space-y-4">
          <h2 className="text-2xl sm:text-3xl font-serif text-primary flex items-center gap-2.5">
            <Building2 className="w-5 h-5 text-accent shrink-0" />
            <span>{sector.whySection.title}</span>
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-primary/80 font-light leading-relaxed">
            {sector.whySection.paragraphs.map((paragraph, i) => (
              <p key={i}>{renderFormattedText(paragraph)}</p>
            ))}
          </div>
        </div>
      </div>

      {/* Zones & Guest Profiles Grid */}
      <div className="container mx-auto px-6 max-w-5xl mb-14 text-left">
        <div data-reveal-stagger className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div data-reveal data-tilt-card className="anim-card bg-white p-8 rounded-3xl border border-primary/10 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-serif text-primary mb-5 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-accent shrink-0" />
              <span>{sector.zonesSection.title}</span>
            </h2>
            <ul className="space-y-3 text-xs sm:text-sm text-primary/80 font-light leading-relaxed">
              {sector.zonesSection.items.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="text-accent font-bold mt-0.5">•</span>
                  <span>{renderFormattedText(item)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal data-tilt-card className="anim-card bg-white p-8 rounded-3xl border border-primary/10 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-serif text-primary mb-5 flex items-center gap-2">
              <Users className="w-5 h-5 text-accent shrink-0" />
              <span>{sector.guestsSection.title}</span>
            </h2>
            <ul className="space-y-3 text-xs sm:text-sm text-primary/80 font-light leading-relaxed">
              {sector.guestsSection.items.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{renderFormattedText(item)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Management & Regulation */}
      <div data-reveal-stagger className="container mx-auto px-6 max-w-5xl mb-14 text-left space-y-8">
        <div data-reveal className="bg-white p-8 sm:p-10 rounded-3xl border border-primary/10 shadow-sm space-y-4">
          <h2 className="text-xl sm:text-2xl font-serif text-primary flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-accent shrink-0" />
            <span>{sector.managementSection.title}</span>
          </h2>
          <p className="text-sm sm:text-base text-primary/80 font-light leading-relaxed">
            {renderFormattedText(sector.managementSection.body)}
          </p>
        </div>

        <div data-reveal className="bg-white p-8 sm:p-10 rounded-3xl border border-primary/10 shadow-sm space-y-4">
          <h2 className="text-xl sm:text-2xl font-serif text-primary flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-accent shrink-0" />
            <span>{sector.regulationSection.title}</span>
          </h2>
          <p className="text-sm sm:text-base text-primary/80 font-light leading-relaxed">
            {renderFormattedText(sector.regulationSection.body)}
          </p>
        </div>
      </div>

      {/* Tips Section */}
      <div className="container mx-auto px-6 max-w-5xl mb-16 text-left">
        <div data-reveal className="bg-neutral-100 border border-black/15 p-8 sm:p-10 rounded-3xl space-y-5">
          <h2 className="text-xl sm:text-2xl font-serif text-primary flex items-center gap-2.5">
            <Lightbulb className="w-5 h-5 text-accent shrink-0" />
            <span>{sector.tipsSection.title}</span>
          </h2>
          <ol className="space-y-3.5 text-sm sm:text-base text-primary/80 font-light leading-relaxed">
            {sector.tipsSection.items.map((tip, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="font-semibold text-accent shrink-0">{i + 1}.</span>
                <span>{renderFormattedText(tip)}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Sector FAQ Section (H2 -> H3 questions + <p> answers) */}
      <div className="container mx-auto px-6 max-w-5xl mb-20 text-left">
        <h2 data-reveal className="text-2xl sm:text-3xl font-serif text-primary mb-8 flex items-center gap-2.5">
          <HelpCircle className="w-6 h-6 text-accent shrink-0" />
          <span>{sector.faqTitle}</span>
        </h2>
        <div data-reveal-stagger className="space-y-4">
          {sector.faqs.map((faq, i) => (
            <div
              key={i}
              data-reveal
              data-tilt-card
              className="anim-card bg-white p-6 sm:p-8 rounded-2xl border border-primary/10 shadow-sm space-y-2.5"
            >
              <h3 className="text-lg sm:text-xl font-serif font-semibold text-primary">
                {faq.question}
              </h3>
              <p className="text-sm sm:text-base text-primary/80 font-light leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Other Sectors Navigation */}
      <div className="container mx-auto px-6 max-w-5xl mb-24 text-left">
        <h2 data-reveal className="text-sm uppercase tracking-[0.2em] font-semibold text-primary mb-6">
          Nos autres secteurs
        </h2>
        <div data-reveal-stagger className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {Object.values(SECTORS_DATA)
            .filter((s) => s.slug !== sector.slug)
            .map((other) => (
              <a
                key={other.slug}
                data-reveal
                data-tilt-card
                href={`/${other.slug}`}
                className="anim-card anim-btn p-4 bg-white border border-primary/10 rounded-xl hover:border-accent text-xs font-semibold text-primary flex items-center justify-between"
              >
                <span>{other.name}</span>
                <ArrowRight className="w-3.5 h-3.5 text-accent" />
              </a>
            ))}
        </div>
      </div>

      <Contact />
    </div>
  );
}
