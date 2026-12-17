import fs from "fs";
import path from "path";
import React from "react";
import { renderToString } from "react-dom/server";
import App from "../src/App";
import { SEO_DATA } from "../src/data/seoData";
import type { SSRComponentMap } from "../src/context/SSRContext";

import ServicesPage from "../pages/ServicesPage";
import TarifsPage from "../pages/TarifsPage";
import AboutPage from "../pages/AboutPage";
import SectorPage from "../pages/SectorPage";
import BlogIndexPage from "../pages/BlogIndexPage";
import BlogPostPage from "../pages/BlogPostPage";
import LegalPage from "../pages/LegalPage";
import NotFoundPage from "../pages/NotFoundPage";
import RevenueEstimator from "../components/RevenueEstimator";
import CookieBanner from "../components/CookieBanner";
import CookiePreferencesModal from "../components/CookiePreferencesModal";

const ssrComponents: SSRComponentMap = {
  ServicesPage,
  TarifsPage,
  AboutPage,
  SectorPage,
  BlogIndexPage,
  BlogPostPage,
  LegalPage,
  NotFoundPage,
  RevenueEstimator,
  CookieBanner,
  CookiePreferencesModal,
};

const distDir = path.join(process.cwd(), "dist");
const templatePath = path.join(distDir, "index.html");

export async function prerender() {
  if (!fs.existsSync(templatePath)) {
    console.log("No dist/index.html found to prerender. Run 'vite build' first.");
    return;
  }

  let template = fs.readFileSync(templatePath, "utf-8");

  // Preload only fonts used above the fold
  const assetsDir = path.join(distDir, "assets");
  let commonFontPreloads = "";
  let homeItalicPreload = "";
  if (fs.existsSync(assetsDir)) {
    const assetFiles = fs.readdirSync(assetsDir);
    const findFont = (prefix: string) =>
      assetFiles.find((f) => f.startsWith(prefix) && f.endsWith(".woff2"));

    const coreFonts = [
      findFont("cormorant-garamond-latin-400-normal-"),
      findFont("montserrat-latin-300-normal-"),
      findFont("montserrat-latin-400-normal-"),
      findFont("montserrat-latin-700-normal-"),
    ].filter(Boolean) as string[];

    commonFontPreloads = coreFonts
      .map((f) => `<link rel="preload" as="font" type="font/woff2" href="/assets/${f}" crossorigin />`)
      .join("\n    ");

    const italicFont = findFont("cormorant-garamond-latin-400-italic-");
    if (italicFont) {
      homeItalicPreload = `\n    <link rel="preload" as="font" type="font/woff2" href="/assets/${italicFont}" crossorigin />`;
    }

    if (coreFonts.length > 0) {
      console.log(`✓ Added font preloads: ${coreFonts.join(", ")}`);
    }
  }

  // Inline the compiled stylesheet to eliminate render-blocking CSS requests (CSP-safe)
  const cssLinkRegex = /<link\s+[^>]*rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/i;
  const cssMatch = template.match(cssLinkRegex);
  if (cssMatch) {
    const cssRelPath = cssMatch[1].replace(/^\//, "");
    const cssFullPath = path.join(distDir, cssRelPath);
    if (fs.existsSync(cssFullPath)) {
      const cssContent = fs.readFileSync(cssFullPath, "utf-8");
      template = template.replace(cssMatch[0], () => `<style>${cssContent}</style>`);
      console.log(`✓ Inlined critical stylesheet: ${cssMatch[1]} (${(cssContent.length / 1024).toFixed(1)} KB)`);
    }
  }

  console.log("Starting static HTML prerendering for all routes...");

  for (const [route, meta] of Object.entries(SEO_DATA)) {
    try {
      // Synchronous SSR render: full HTML in-place with zero <template> or inline $RC/$RB scripts
      const appHtml = renderToString(
        React.createElement(App, { initialPath: route, ssrComponents })
      );

      // Customize metadata in the template for this specific route
      let html = template;

      // 0. Inject font preloads (include italic heading font on Home only)
      const routeFontPreloads =
        route === "/" ? `${commonFontPreloads}${homeItalicPreload}` : commonFontPreloads;
      if (routeFontPreloads) {
        html = html.replace("<!-- Font Preload -->", () => routeFontPreloads);
      } else {
        html = html.replace(/\s*<!-- Font Preload -->/i, "");
      }

      // 1. Title
      html = html.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${meta.title}</title>`);

      // 2. Meta description
      if (/<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/i.test(html)) {
        html = html.replace(
          /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/i,
          () => `<meta name="description" content="${meta.description}" />`
        );
      } else {
        html = html.replace("</head>", () => `  <meta name="description" content="${meta.description}" />\n</head>`);
      }

      // 3. Canonical link (omitted on /404)
      if (route === "/404" || !meta.canonical) {
        html = html.replace(/\s*<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/?>/i, "");
      } else if (/<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/?>/i.test(html)) {
        html = html.replace(
          /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/?>/i,
          () => `<link rel="canonical" href="${meta.canonical}" />`
        );
      } else {
        html = html.replace("</head>", () => `  <link rel="canonical" href="${meta.canonical}" />\n</head>`);
      }

      // 4. Open Graph tags
      html = html.replace(
        /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/?>/i,
        () => `<meta property="og:title" content="${meta.title}" />`
      );
      html = html.replace(
        /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/?>/i,
        () => `<meta property="og:description" content="${meta.description}" />`
      );
      if (meta.canonical) {
        html = html.replace(
          /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/?>/i,
          () => `<meta property="og:url" content="${meta.canonical}" />`
        );
      } else {
        html = html.replace(/\s*<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/?>/i, "");
      }

      // 5. Twitter Card tags (title, description, url)
      if (/<meta\s+(?:name|property)="twitter:title"\s+content="[\s\S]*?"\s*\/?>/i.test(html)) {
        html = html.replace(
          /<meta\s+(?:name|property)="twitter:title"\s+content="[\s\S]*?"\s*\/?>/i,
          () => `<meta name="twitter:title" content="${meta.title}" />`
        );
      } else {
        html = html.replace("</head>", () => `  <meta name="twitter:title" content="${meta.title}" />\n</head>`);
      }

      if (/<meta\s+(?:name|property)="twitter:description"\s+content="[\s\S]*?"\s*\/?>/i.test(html)) {
        html = html.replace(
          /<meta\s+(?:name|property)="twitter:description"\s+content="[\s\S]*?"\s*\/?>/i,
          () => `<meta name="twitter:description" content="${meta.description}" />`
        );
      } else {
        html = html.replace("</head>", () => `  <meta name="twitter:description" content="${meta.description}" />\n</head>`);
      }

      if (!meta.canonical) {
        html = html.replace(/\s*<meta\s+(?:name|property)="twitter:url"\s+content="[\s\S]*?"\s*\/?>/i, "");
      } else if (/<meta\s+(?:name|property)="twitter:url"\s+content="[\s\S]*?"\s*\/?>/i.test(html)) {
        html = html.replace(
          /<meta\s+(?:name|property)="twitter:url"\s+content="[\s\S]*?"\s*\/?>/i,
          () => `<meta name="twitter:url" content="${meta.canonical}" />`
        );
      } else {
        html = html.replace("</head>", () => `  <meta name="twitter:url" content="${meta.canonical}" />\n</head>`);
      }

      // Keep WebSite JSON-LD and hero preload on home page (/) only
      if (route !== "/") {
        html = html.replace(
          /\s*<!-- Hero Preload \(Home only\) -->[\s\S]*?<!-- \/Hero Preload -->/i,
          ""
        );
        html = html.replace(
          /\s*<!-- Structured Data \(JSON-LD\) : WebSite \(Home only\) -->[\s\S]*?<!-- \/Structured Data \(JSON-LD\) : WebSite -->/i,
          ""
        );
      }

      // Add noindex, follow on 404 page
      if (route === "/404") {
        html = html.replace("</head>", `  <meta name="robots" content="noindex, follow" />\n</head>`);
      }

      // Inject rendered app HTML into root div
      html = html.replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`);

      // Determine output file path
      let outFilePath = templatePath;
      if (route === "/") {
        outFilePath = templatePath;
      } else if (route === "/404") {
        outFilePath = path.join(distDir, "404.html");
      } else {
        const routeDir = path.join(distDir, route.replace(/^\//, ""));
        if (!fs.existsSync(routeDir)) {
          fs.mkdirSync(routeDir, { recursive: true });
        }
        outFilePath = path.join(routeDir, "index.html");
      }

      fs.writeFileSync(outFilePath, html, "utf-8");
      console.log(`✓ Pre-rendered: ${route} -> ${path.relative(distDir, outFilePath)}`);
    } catch (err) {
      console.error(`Error prerendering route ${route}:`, err);
    }
  }

  console.log("Static HTML prerendering completed successfully!");
}

if (process.argv[1]?.endsWith("prerender.ts")) {
  prerender();
}
