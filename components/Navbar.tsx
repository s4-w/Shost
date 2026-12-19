import { lazy, Suspense, useEffect, useState } from "react";
import { Menu, Phone, ChevronDown, MapPin } from "lucide-react";
import Logo from "@/components/Logo";
import { useRouter } from "@/src/context/RouterContext";
import { onWindowScroll } from "@/src/lib/animations";

const ContactModal = lazy(() => import("./ContactModal"));
const MobileMenuDrawer = lazy(() => import("./MobileMenuDrawer"));

export default function Navbar() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSectorDropdownOpen, setIsSectorDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { path } = useRouter();

  useEffect(() => {
    return onWindowScroll((scrollY) => {
      const next = scrollY > 40;
      setIsScrolled((prev) => (prev === next ? prev : next));
    });
  }, []);

  const isHome = path === "/";
  // Sur la page d'accueil (en haut sur fond photo sombre) : blanc. Défilé (> 40px) ou pages internes : noir sur fond clair.
  const isDark = isHome && !isScrolled;

  const navLinks = [
    { name: "Accueil", href: isHome ? "#home" : "/" },
    { name: "Services", href: isHome ? "#services" : "/services" },
    { name: "Tarifs", href: isHome ? "#honoraires" : "/tarifs" },
    { name: "Secteurs", isDropdown: true },
    { name: "Blog", href: "/blog" },
    { name: "FAQ", href: isHome ? "#faq" : "/#faq" },
    { name: "Qui sommes-nous", href: "/qui-sommes-nous" },
  ];

  const sectorLinks = [
    { name: "Grenoble Hyper-Centre", href: "/conciergerie-airbnb-grenoble" },
    { name: "Voiron & Pays Voironnais", href: "/secteur-voiron" },
    { name: "Meylan & Inovallée", href: "/secteur-meylan" },
    { name: "Échirolles & Agglo Sud", href: "/secteur-echirolles" },
    { name: "Saint-Martin-d'Hères", href: "/secteur-saint-martin-d-heres" },
    { name: "Vallée du Grésivaudan", href: "/secteur-gresivaudan" },
  ];

  return (
    <nav
      data-header-theme={isDark ? "dark" : "light"}
      className={`fixed top-0 left-0 right-0 ${
        isContactOpen ? "z-[155]" : "z-50"
      } transition-[background-color,box-shadow,backdrop-filter,border-color,padding] duration-300 ease-out ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md border-b border-black/5 shadow-[0_8px_28px_rgba(0,0,0,0.08)] py-3"
          : "bg-transparent border-b border-transparent shadow-none py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between gap-4">
        {/* Zone 1 : Logo - Agrandis (90px sur ordinateur, 64px sur mobile), marge >= 24px autour, sans déformation */}
        <div className="flex items-center shrink-0 mr-6 sm:mr-8">
          <a
            href="/"
            className={`flex items-center group shrink-0 h-[64px] md:h-[90px] w-auto relative focus:outline-none origin-left transition-transform duration-300 ease-out ${
              isScrolled ? "scale-[0.82]" : "scale-100"
            }`}
            aria-label="SHOST Conciergerie - Accueil"
          >
            <Logo
              className="h-[64px] md:h-[90px] w-auto shrink-0 object-contain"
              light={isDark}
              eager={true}
            />
          </a>
        </div>

        {/* Zone 2 : Navigation Desktop (repliée en burger avant de toucher le logo, dès < 1280px) */}
        <div className="hidden xl:flex items-center gap-5 2xl:gap-7 shrink min-w-0">
          {navLinks.map((link) => {
            if (link.isDropdown) {
              return (
                <div
                  key="secteurs-menu"
                  className="relative group"
                  onMouseEnter={() => setIsSectorDropdownOpen(true)}
                  onMouseLeave={() => setIsSectorDropdownOpen(false)}
                >
                  <button
                    type="button"
                    className={`anim-nav-link text-[11px] 2xl:text-xs font-semibold uppercase tracking-[0.16em] whitespace-nowrap transition-colors duration-300 flex items-center gap-1 cursor-pointer py-2 ${
                      isDark
                        ? "text-white hover:text-accent drop-shadow-xs"
                        : "text-black hover:text-accent"
                    }`}
                  >
                    <span>Secteurs</span>
                    <ChevronDown className="w-3.5 h-3.5 opacity-80 group-hover:rotate-180 transition-transform duration-300" />
                  </button>

                  {isSectorDropdownOpen && (
                    <div className="absolute top-full left-0 w-64 bg-white text-black shadow-2xl rounded-2xl py-3 border border-black/10 transition-all z-[60]">
                      {sectorLinks.map((s) => (
                        <a
                          key={s.href}
                          href={s.href}
                          onClick={() => setIsSectorDropdownOpen(false)}
                          className="block px-5 py-2.5 text-xs text-black hover:text-accent hover:bg-stone-50 transition-colors font-medium text-left"
                        >
                          {s.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={link.name}
                href={link.href}
                className={`anim-nav-link text-[11px] 2xl:text-xs font-semibold uppercase tracking-[0.16em] whitespace-nowrap transition-colors duration-300 py-2 ${
                  isDark
                    ? "text-white hover:text-accent drop-shadow-xs"
                    : "text-black hover:text-accent"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </div>

        {/* Zone 3 : CTA, Téléphone et Badge d'intervention aligné à droite */}
        <div className="hidden xl:flex flex-col items-end gap-2 shrink-0">
          <div className="flex items-center gap-4">
            <a
              href="tel:0626290649"
              className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider transition-colors duration-300 py-1 ${
                isDark
                  ? "text-white hover:text-accent drop-shadow-xs"
                  : "text-black hover:text-accent"
              }`}
              aria-label="Appeler au 06 26 29 06 49"
            >
              <Phone className="w-4 h-4 text-accent shrink-0" />
              <span>06 26 29 06 49</span>
            </a>

            {/* Bouton « Contact » conservé tel quel (fond blanc, texte noir, bordure fine) */}
            <button
              type="button"
              data-magnetic-btn
              onClick={() => setIsContactOpen(true)}
              className="anim-btn inline-flex items-center justify-center bg-white hover:bg-accent text-black font-bold uppercase tracking-[0.15em] text-[11px] rounded-xl px-5 py-2.5 min-h-[44px] shadow-md transition-all duration-300 cursor-pointer border border-black/10 shrink-0"
            >
              Contact
            </button>
          </div>

          {/* Badge « Grenoble · Voiron · Meylan · Grésivaudan » aligné à droite sous le téléphone et Contact */}
          <span
            className={`inline-flex items-center gap-1.5 text-[10px] 2xl:text-[11px] font-semibold tracking-wider uppercase text-accent ${
              isDark
                ? "bg-white/10 border-white/15 drop-shadow-xs"
                : "bg-black/5 border-black/10"
            } backdrop-blur-md px-3 py-1 rounded-full border whitespace-nowrap`}
          >
            <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
            Grenoble · Voiron · Meylan · Grésivaudan
          </span>
        </div>

        {/* Mobile & Tablette (< 1280px) : Repliement automatique en burger avant de toucher le logo */}
        <div className="xl:hidden flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setIsContactOpen(true)}
            className="inline-flex items-center justify-center bg-white hover:bg-accent text-black font-bold uppercase tracking-wider text-[11px] rounded-xl px-3.5 sm:px-4 min-h-[44px] shadow-md transition-all duration-300 cursor-pointer border border-black/10 shrink-0"
          >
            Contact
          </button>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(true)}
            className={`transition-colors duration-300 cursor-pointer w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl ${
              isDark
                ? "text-white hover:bg-white/10"
                : "text-black hover:bg-black/5"
            }`}
            aria-label="Ouvrir le menu de navigation"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <Suspense fallback={null}>
          <MobileMenuDrawer
            open={isMobileMenuOpen}
            onOpenChange={setIsMobileMenuOpen}
            isHome={isHome}
            sectorLinks={sectorLinks}
            onOpenContact={() => setIsContactOpen(true)}
          />
        </Suspense>
      )}

      {isContactOpen && (
        <Suspense fallback={null}>
          <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
        </Suspense>
      )}
    </nav>
  );
}
