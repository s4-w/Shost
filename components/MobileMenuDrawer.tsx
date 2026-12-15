import { Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import Logo from "@/components/Logo";

interface MobileMenuDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isHome: boolean;
  sectorLinks: Array<{ name: string; href: string }>;
  onOpenContact: () => void;
}

export default function MobileMenuDrawer({
  open,
  onOpenChange,
  isHome,
  sectorLinks,
  onOpenContact,
}: MobileMenuDrawerProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="bg-white border-l-black/10 w-full sm:max-w-md p-0 overflow-y-auto z-[160]">
        <div className="flex flex-col min-h-full bg-white">
          {/* Header Menu Mobile avec logo et badge des zones d'intervention */}
          <div className="p-6 border-b border-black/10 bg-white flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="h-[52px] w-auto">
                <Logo className="h-[52px] w-auto" light={false} />
              </div>
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-accent">Menu</span>
            </div>

            {/* Badge d'intervention sur mobile dans le header du menu burger sans chevauchement */}
            <div>
              <span className="inline-flex items-center gap-1.5 text-[9px] font-semibold tracking-wider uppercase text-accent bg-black/5 border border-black/10 px-2.5 py-1 rounded-full">
                <MapPin className="w-3 h-3 text-accent shrink-0" />
                Grenoble · Voiron · Meylan · Grésivaudan
              </span>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="flex-1 py-6 px-6 sm:px-8 space-y-6 text-left">
            <div className="space-y-2">
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-black/75 mb-2">Navigation</p>
              <div className="flex flex-col">
                <a
                  href={isHome ? "#home" : "/"}
                  onClick={() => onOpenChange(false)}
                  className="py-3 px-3 text-sm font-semibold uppercase tracking-wider text-black hover:text-accent hover:bg-stone-50 rounded-lg transition-colors flex items-center min-h-[44px]"
                >
                  Accueil
                </a>
                <a
                  href={isHome ? "#services" : "/services"}
                  onClick={() => onOpenChange(false)}
                  className="py-3 px-3 text-sm font-semibold uppercase tracking-wider text-black hover:text-accent hover:bg-stone-50 rounded-lg transition-colors flex items-center min-h-[44px]"
                >
                  Services
                </a>
                <a
                  href={isHome ? "#honoraires" : "/tarifs"}
                  onClick={() => onOpenChange(false)}
                  className="py-3 px-3 text-sm font-semibold uppercase tracking-wider text-black hover:text-accent hover:bg-stone-50 rounded-lg transition-colors flex items-center min-h-[44px]"
                >
                  Tarifs & Commission
                </a>
                <a
                  href="/blog"
                  onClick={() => onOpenChange(false)}
                  className="py-3 px-3 text-sm font-semibold uppercase tracking-wider text-black hover:text-accent hover:bg-stone-50 rounded-lg transition-colors flex items-center min-h-[44px]"
                >
                  Blog
                </a>
                <a
                  href={isHome ? "#faq" : "/#faq"}
                  onClick={() => onOpenChange(false)}
                  className="py-3 px-3 text-sm font-semibold uppercase tracking-wider text-black hover:text-accent hover:bg-stone-50 rounded-lg transition-colors flex items-center min-h-[44px]"
                >
                  FAQ
                </a>
                <a
                  href="/qui-sommes-nous"
                  onClick={() => onOpenChange(false)}
                  className="py-3 px-3 text-sm font-semibold uppercase tracking-wider text-black hover:text-accent hover:bg-stone-50 rounded-lg transition-colors flex items-center min-h-[44px]"
                >
                  Qui sommes-nous
                </a>
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t border-black/10">
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-black/75 mb-2">Secteurs</p>
              <div className="grid grid-cols-1 gap-1">
                {sectorLinks.map((s) => (
                  <a
                    key={s.href}
                    href={s.href}
                    onClick={() => onOpenChange(false)}
                    className="py-2.5 px-3 text-xs text-black/80 hover:text-accent hover:bg-stone-50 rounded-lg transition-colors font-medium flex items-center min-h-[44px]"
                  >
                    {s.name}
                  </a>
                ))}
              </div>
            </div>
          </nav>

          {/* Footer mobile */}
          <div className="p-6 border-t border-black/10 bg-stone-50 space-y-4">
            <a
              href="tel:0626290649"
              className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider py-3.5 px-4 bg-white border border-black/10 rounded-xl text-black hover:text-accent shadow-xs min-h-[44px]"
            >
              <Phone className="w-4 h-4 text-accent shrink-0" />
              <span>06 26 29 06 49</span>
            </a>

            <Button
              onClick={() => {
                onOpenChange(false);
                onOpenContact();
              }}
              className="w-full bg-white hover:bg-accent text-black text-xs font-bold uppercase tracking-wider py-3.5 rounded-xl shadow-md cursor-pointer border border-black/10 min-h-[44px]"
            >
              Contact
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
