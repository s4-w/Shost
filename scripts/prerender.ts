import fs from "fs";
import path from "path";
import { Writable } from "stream";
import React from "react";
import { renderToPipeableStream } from "react-dom/server";
import App from "../src/App";
import { SEO_DATA } from "../src/data/seoData";

const distDir = path.join(process.cwd(), "dist");
const templatePath = path.join(distDir, "index.html");

function renderAppToString(route: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    const writable = new Writable({
      write(chunk, _encoding, callback) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
        callback();
      },
    });

    const { pipe } = renderToPipeableStream(
      React.createElement(App, { initialPath: route }),
      {
        onAllReady() {
          pipe(writable);
        },
        onShellError(err) {
          reject(err);
        },
        onError(err) {
          console.error(`SSR error on route ${route}:`, err);
        },
      }
    );

    writable.on("finish", () => resolve(Buffer.concat(chunks).toString("utf-8")));
    writable.on("error", reject);
  });
}

export async function prerender() {
  if (!fs.existsSync(templatePath)) {
    console.log("No dist/index.html found to prerender. Run 'vite build' first.");
    return;
  }

  let template = fs.readFileSync(templatePath, "utf-8");

  // Preload only the above-the-fold heading font (Cormorant Garamond 400 normal)
  const assetsDir = path.join(distDir, "assets");
  if (fs.existsSync(assetsDir)) {
    const assetFiles = fs.readdirSync(assetsDir);
    const cormorantFont = assetFiles.find(
      (f) => f.startsWith("cormorant-garamond-latin-400-normal-") && f.endsWith(".woff2")
    );
    if (cormorantFont) {
      const preloadTag = `<link rel="preload" as="font" type="font/woff2" href="/assets/${cormorantFont}" crossorigin />`;
      template = template.replace("<!-- Font Preload -->", () => preloadTag);
      console.log(`✓ Added font preload: /assets/${cormorantFont}`);
    } else {
      template = template.replace(/\s*<!-- Font Preload -->/i, "");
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
      // Render React component tree (including React.lazy boundaries) to HTML
      const appHtml = await renderAppToString(route);

      // Customize metadata in the template for this specific route
      let html = template;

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

      // Add noindex on 404 page
      if (route === "/404") {
        html = html.replace("</head>", `  <meta name="robots" content="noindex, nofollow" />\n</head>`);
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
