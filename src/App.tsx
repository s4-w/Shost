import React, { lazy, Suspense, useEffect, useRef } from "react";
import { initAnimations, scanAnimations } from "@/src/lib/animations";
import { RouterProvider, useRouter } from "@/src/context/RouterContext";
import { LanguageProvider } from "@/src/context/LanguageContext";
import { CookieProvider } from "@/src/context/CookieContext";
import { SSRProvider, SSRComponentMap, useSSRComponent } from "@/src/context/SSRContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileFloatingBar from "@/components/MobileFloatingBar";
import SectionNavigator from "@/components/SectionNavigator";

import HomePage from "@/pages/HomePage";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

const ServicesPage = lazy(() => import("@/pages/ServicesPage"));
const TarifsPage = lazy(() => import("@/pages/TarifsPage"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const SectorPage = lazy(() => import("@/pages/SectorPage"));
const BlogIndexPage = lazy(() => import("@/pages/BlogIndexPage"));
const BlogPostPage = lazy(() => import("@/pages/BlogPostPage"));
const LegalPage = lazy(() => import("@/pages/LegalPage"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));
const CookieBanner = lazy(() => import("@/components/CookieBanner"));
const CookiePreferencesModal = lazy(() => import("@/components/CookiePreferencesModal"));

function PageRouter() {
  const { path } = useRouter();

  // Normalize path by removing trailing slash if not root
  const cleanPath = path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
  const initialPathRef = useRef<string>(cleanPath);
  const hasNavigatedRef = useRef<boolean>(false);

  if (cleanPath !== initialPathRef.current) {
    hasNavigatedRef.current = true;
  }

  useEffect(() => {
    return initAnimations();
  }, []);

  useEffect(() => {
    const id = requestAnimationFrame(() => scanAnimations(document));
    return () => cancelAnimationFrame(id);
  }, [cleanPath]);

  const ActiveServicesPage = useSSRComponent("ServicesPage", ServicesPage);
  const ActiveTarifsPage = useSSRComponent("TarifsPage", TarifsPage);
  const ActiveAboutPage = useSSRComponent("AboutPage", AboutPage);
  const ActiveSectorPage = useSSRComponent("SectorPage", SectorPage);
  const ActiveBlogIndexPage = useSSRComponent("BlogIndexPage", BlogIndexPage);
  const ActiveBlogPostPage = useSSRComponent("BlogPostPage", BlogPostPage);
  const ActiveLegalPage = useSSRComponent("LegalPage", LegalPage);
  const ActiveNotFoundPage = useSSRComponent("NotFoundPage", NotFoundPage);
  const ActiveCookieBanner = useSSRComponent("CookieBanner", CookieBanner);
  const ActiveCookiePreferencesModal = useSSRComponent("CookiePreferencesModal", CookiePreferencesModal);

  let pageContent = <HomePage />;

  if (cleanPath === "/" || cleanPath === "") {
    pageContent = <HomePage />;
  } else if (cleanPath === "/services") {
    pageContent = <ActiveServicesPage />;
  } else if (cleanPath === "/tarifs") {
    pageContent = <ActiveTarifsPage />;
  } else if (cleanPath === "/qui-sommes-nous") {
    pageContent = <ActiveAboutPage />;
  } else if (cleanPath === "/conciergerie-airbnb-grenoble") {
    pageContent = <ActiveSectorPage slug="conciergerie-airbnb-grenoble" />;
  } else if (cleanPath === "/secteur-voiron") {
    pageContent = <ActiveSectorPage slug="secteur-voiron" />;
  } else if (cleanPath === "/secteur-echirolles") {
    pageContent = <ActiveSectorPage slug="secteur-echirolles" />;
  } else if (cleanPath === "/secteur-meylan") {
    pageContent = <ActiveSectorPage slug="secteur-meylan" />;
  } else if (cleanPath === "/secteur-saint-martin-d-heres") {
    pageContent = <ActiveSectorPage slug="secteur-saint-martin-d-heres" />;
  } else if (cleanPath === "/secteur-gresivaudan") {
    pageContent = <ActiveSectorPage slug="secteur-gresivaudan" />;
  } else if (cleanPath === "/blog") {
    pageContent = <ActiveBlogIndexPage />;
  } else if (cleanPath.startsWith("/blog/")) {
    const slug = cleanPath.replace("/blog/", "");
    pageContent = <ActiveBlogPostPage slug={slug} />;
  } else if (cleanPath === "/mentions-legales") {
    pageContent = <ActiveLegalPage slug="mentions-legales" />;
  } else if (cleanPath === "/politique-de-confidentialite") {
    pageContent = <ActiveLegalPage slug="politique-de-confidentialite" />;
  } else if (cleanPath === "/politique-cookies") {
    pageContent = <ActiveLegalPage slug="politique-cookies" />;
  } else if (cleanPath === "/cgv") {
    pageContent = <ActiveLegalPage slug="cgv" />;
  } else {
    pageContent = <ActiveNotFoundPage />;
  }

  const showBreadcrumb = cleanPath !== "/" && cleanPath !== "" && cleanPath !== "/404";

  return (
    <div className="min-h-screen selection:bg-accent selection:text-primary flex flex-col justify-between pb-14 md:pb-0">
      <div id="reading-progress-bar" className="reading-progress-bar" aria-hidden="true" />
      {showBreadcrumb && <BreadcrumbSchema path={cleanPath} />}
      <Navbar />
      <main id="main-content" className="flex-grow">
        <div
          key={cleanPath}
          className={hasNavigatedRef.current ? "page-enter" : undefined}
        >
          <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
            {pageContent}
          </Suspense>
        </div>
      </main>
      <Footer />
      <Suspense fallback={null}>
        <ActiveCookieBanner />
        <ActiveCookiePreferencesModal />
      </Suspense>
      <MobileFloatingBar />
      <SectionNavigator />
    </div>
  );
}

export default function App({
  initialPath,
  ssrComponents,
}: {
  initialPath?: string;
  ssrComponents?: SSRComponentMap;
}) {
  return (
    <SSRProvider value={ssrComponents ?? null}>
      <LanguageProvider>
        <RouterProvider initialPath={initialPath}>
          <CookieProvider>
            <PageRouter />
          </CookieProvider>
        </RouterProvider>
      </LanguageProvider>
    </SSRProvider>
  );
}
