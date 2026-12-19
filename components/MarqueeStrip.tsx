import React from "react";

const COMMUNES = [
  "Grenoble",
  "Meylan",
  "Saint-Martin-d'Hères",
  "Échirolles",
  "Voiron",
  "Grésivaudan",
  "Inovallée",
  "Corenc",
  "Montbonnot",
  "Crolles",
  "Bernin",
  "Fontaine",
  "Seyssinet-Pariset",
  "Vizille",
];

function MarqueeSequence() {
  return (
    <div className="flex items-center shrink-0">
      {COMMUNES.map((name) => (
        <span key={name} className="inline-flex items-center shrink-0">
          <span className="font-serif italic text-lg sm:text-xl tracking-wide text-white/90 px-5 sm:px-7 whitespace-nowrap">
            {name}
          </span>
          <span
            className="inline-block text-[10px] leading-none"
            style={{ color: "#c5a059" }}
          >
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

export default function MarqueeStrip() {
  return (
    <div
      data-marquee
      aria-hidden="true"
      className="relative z-10 bg-black border-y border-white/10 py-3.5 sm:py-4 overflow-hidden select-none -mt-6 sm:-mt-8 pb-10 sm:pb-12 md:pb-20"
    >
      <div className="marquee-track">
        <MarqueeSequence />
        <MarqueeSequence />
      </div>
    </div>
  );
}
