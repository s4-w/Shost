import React, { lazy, Suspense } from "react";
import { RouterProvider, useRouter } from "@/src/context/RouterContext";
import { LanguageProvider } from "@/src/context/LanguageContext";
import { CookieProvider } from "@/src/context/CookieContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileFloatingBar from "@/components/MobileFloatingBar";
import SectionNavigator from "@/components/SectionNavigator";

import HomePage from "@/pages/HomePage";

const BreadcrumbSchema = lazy(() => import("@/components/BreadcrumbSchema"));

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

  let pageContent = <HomePage />;

  if (cleanPath === "/" || cleanPath === "") {
    pageContent = <HomePage />;
  } else if (cleanPath === "/services") {
    pageContent = <ServicesPage />;
  } else if (cleanPath === "/tarifs") {
    pageContent = <TarifsPage />;
  } else if (cleanPath === "/qui-sommes-nous") {
    pageContent = <AboutPage />;
  } else if (cleanPath === "/conciergerie-airbnb-grenoble") {
    pageContent = <SectorPage slug="conciergerie-airbnb-grenoble" />;
  } else if (cleanPath === "/secteur-voiron") {
    pageContent = <SectorPage slug="secteur-voiron" />;
  } else if (cleanPath === "/secteur-echirolles") {
    pageContent = <SectorPage slug="secteur-echirolles" />;
  } else if (cleanPath === "/secteur-meylan") {
    pageContent = <SectorPage slug="secteur-meylan" />;
  } else if (cleanPath === "/secteur-saint-martin-d-heres") {
    pageContent = <SectorPage slug="secteur-saint-martin-d-heres" />;
  } else if (cleanPath === "/secteur-gresivaudan") {
    pageContent = <SectorPage slug="secteur-gresivaudan" />;
  } else if (cleanPath === "/blog") {
    pageContent = <BlogIndexPage />;
  } else if (cleanPath.startsWith("/blog/")) {
    const slug = cleanPath.replace("/blog/", "");
    pageContent = <BlogPostPage slug={slug} />;
  } else if (cleanPath === "/mentions-legales") {
    pageContent = <LegalPage slug="mentions-legales" />;
  } else if (cleanPath === "/politique-de-confidentialite") {
    pageContent = <LegalPage slug="politique-de-confidentialite" />;
  } else if (cleanPath === "/politique-cookies") {
    pageContent = <LegalPage slug="politique-cookies" />;
  } else if (cleanPath === "/cgv") {
    pageContent = <LegalPage slug="cgv" />;
  } else {
    pageContent = <NotFoundPage />;
  }

  const showBreadcrumb = cleanPath !== "/" && cleanPath !== "" && cleanPath !== "/404";

  return (
    <div className="min-h-screen selection:bg-accent selection:text-primary flex flex-col justify-between pb-14 md:pb-0">
      {showBreadcrumb && (
        <Suspense fallback={null}>
          <BreadcrumbSchema path={cleanPath} />
        </Suspense>
      )}
      <Navbar />
      <main id="main-content" className="flex-grow">
        <Suspense fallback={<div className="min-h-[60vh]" aria-hidden="true" />}>
          {pageContent}
        </Suspense>
      </main>
      <Footer />
      <Suspense fallback={null}>
        <CookieBanner />
        <CookiePreferencesModal />
      </Suspense>
      <MobileFloatingBar />
      <SectionNavigator />
    </div>
  );
}

export default function App({ initialPath }: { initialPath?: string }) {
  return (
    <LanguageProvider>
      <RouterProvider initialPath={initialPath}>
        <CookieProvider>
          <PageRouter />
        </CookieProvider>
      </RouterProvider>
    </LanguageProvider>
  );
}
