// Lightweight, zero-dependency animation engine (progressive enhancement).
// - Adds `js-anim` on <html> only when JS runs and prefers-reduced-motion is not `reduce`.
// - Uses ONE shared IntersectionObserver for scroll reveals, image fade-ins, headings, stars, and counters.
// - Immediately reveals elements already in viewport on load, plus a 2.5s safety timeout so nothing stays hidden.
// - Uses ONE passive scroll/resize listener scheduled in a single rAF only when scrolling happens
//   to update the reading progress bar (scaleX), compact header state, and process timeline line.

const ORIGINAL_COUNTER_TEXT = new WeakMap<HTMLElement, string>();
const COUNTED_ELEMENTS = new WeakSet<HTMLElement>();
const OBSERVED_ELEMENTS = new WeakSet<HTMLElement>();

let sharedObserver: IntersectionObserver | null = null;
let mutationObserver: MutationObserver | null = null;
let mutationRaf: number | null = null;
let scrollRaf: number | null = null;
let safetyTimer: number | null = null;
let initialized = false;

const SAFETY_REVEAL_MS = 2500;
const OBSERVE_SELECTOR =
  "[data-reveal], [data-countup], [data-img-fade], [data-heading-mask], [data-gold-rule], [data-star-group]";

const scrollCallbacks = new Set<(scrollY: number) => void>();

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function onWindowScroll(cb: (scrollY: number) => void): () => void {
  scrollCallbacks.add(cb);
  if (typeof window !== "undefined") {
    cb(window.scrollY || 0);
  }
  return () => {
    scrollCallbacks.delete(cb);
  };
}

function animateCounter(el: HTMLElement) {
  if (COUNTED_ELEMENTS.has(el)) return;
  COUNTED_ELEMENTS.add(el);

  const originalText = ORIGINAL_COUNTER_TEXT.get(el) ?? (el.textContent || "");
  ORIGINAL_COUNTER_TEXT.set(el, originalText);

  if (prefersReducedMotion()) return;

  const match = originalText.match(/(\d+(?:[.,]\d+)?)/);
  if (!match || match.index === undefined) return;

  const numStr = match[1];
  const separator = numStr.includes(",") ? "," : numStr.includes(".") ? "." : "";
  const decimals = separator ? numStr.split(separator)[1].length : 0;
  const target = parseFloat(numStr.replace(",", "."));
  if (!Number.isFinite(target) || target === 0) return;

  const prefix = originalText.slice(0, match.index);
  const suffix = originalText.slice(match.index + numStr.length);
  const duration = 1000;
  const startTime = performance.now();

  const step = (now: number) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = target * eased;

    if (progress >= 1) {
      el.textContent = originalText;
      return;
    }

    let formatted = decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString();
    if (separator === ",") {
      formatted = formatted.replace(".", ",");
    }
    el.textContent = `${prefix}${formatted}${suffix}`;
    requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
}

function revealElement(el: HTMLElement) {
  if (el.classList.contains("is-visible")) return;
  el.classList.add("is-visible");
}

function revealAllHidden(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>(OBSERVE_SELECTOR).forEach((el) => {
    if (!el.classList.contains("is-visible")) {
      el.classList.add("is-visible");
    }
    if (el.hasAttribute("data-countup") && !COUNTED_ELEMENTS.has(el)) {
      COUNTED_ELEMENTS.add(el);
      const orig = ORIGINAL_COUNTER_TEXT.get(el);
      if (orig !== undefined) el.textContent = orig;
    }
  });
}

function scheduleSafetyReveal() {
  if (typeof window === "undefined") return;
  if (safetyTimer !== null) {
    window.clearTimeout(safetyTimer);
  }
  safetyTimer = window.setTimeout(() => {
    safetyTimer = null;
    revealAllHidden(document);
  }, SAFETY_REVEAL_MS);
}

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) return null;
  if (sharedObserver) return sharedObserver;

  sharedObserver = new IntersectionObserver(
    (entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;

        if (
          el.hasAttribute("data-reveal") ||
          el.hasAttribute("data-img-fade") ||
          el.hasAttribute("data-heading-mask") ||
          el.hasAttribute("data-gold-rule") ||
          el.hasAttribute("data-star-group")
        ) {
          revealElement(el);
        }
        if (el.hasAttribute("data-countup")) {
          animateCounter(el);
        }

        observer.unobserve(el);
      }
    },
    {
      root: null,
      rootMargin: "0px 0px 0px 0px",
      threshold: 0.01,
    }
  );

  return sharedObserver;
}

export function scanAnimations(root: ParentNode = document) {
  if (typeof window === "undefined") return;

  // Assign 80ms stagger delays to direct children inside [data-reveal-stagger]
  root.querySelectorAll<HTMLElement>("[data-reveal-stagger]").forEach((group) => {
    const items = group.querySelectorAll<HTMLElement>(":scope > [data-reveal]");
    items.forEach((item, index) => {
      if (!item.dataset.revealDelay && !item.style.getPropertyValue("--reveal-delay")) {
        item.style.setProperty("--reveal-delay", `${Math.min(index * 80, 640)}ms`);
      }
    });
  });

  // Apply explicit data-reveal-delay attributes
  root.querySelectorAll<HTMLElement>("[data-reveal-delay]").forEach((el) => {
    const delay = parseInt(el.dataset.revealDelay || "0", 10);
    if (!Number.isNaN(delay)) {
      el.style.setProperty("--reveal-delay", `${delay}ms`);
    }
  });

  // Cache original text for counters before any animation starts
  root.querySelectorAll<HTMLElement>("[data-countup]").forEach((el) => {
    if (!ORIGINAL_COUNTER_TEXT.has(el)) {
      ORIGINAL_COUNTER_TEXT.set(el, el.textContent || "");
    }
  });

  if (prefersReducedMotion()) {
    revealAllHidden(root);
    return;
  }

  const observer = getSharedObserver();
  const targets = root.querySelectorAll<HTMLElement>(OBSERVE_SELECTOR);
  let hasDeferredTarget = false;

  targets.forEach((el) => {
    if (OBSERVED_ELEMENTS.has(el)) return;
    OBSERVED_ELEMENTS.add(el);

    if (!observer) {
      revealElement(el);
      return;
    }

    const rect = el.getBoundingClientRect();
    // Immediately reveal elements already visible in viewport or scrolled past
    if (rect.top < window.innerHeight && rect.bottom >= 0) {
      if (el.hasAttribute("data-countup")) {
        animateCounter(el);
      } else {
        revealElement(el);
      }
      return;
    }

    if (rect.bottom < 0) {
      revealElement(el);
      if (el.hasAttribute("data-countup")) COUNTED_ELEMENTS.add(el);
      return;
    }

    hasDeferredTarget = true;
    observer.observe(el);
  });

  if (hasDeferredTarget) {
    scheduleSafetyReveal();
  }
}

function updateProcessTimeline() {
  const section = document.querySelector<HTMLElement>("[data-process-timeline]");
  if (!section) return;

  const reduced = prefersReducedMotion();
  const rect = section.getBoundingClientRect();
  const vh = window.innerHeight;

  let progress = 1;
  if (!reduced) {
    const start = vh * 0.82;
    const end = vh * 0.25;
    const raw = (start - rect.top) / (start - end + rect.height * 0.45);
    progress = Math.min(Math.max(raw, 0), 1);
  }

  section.style.setProperty("--process-progress", progress.toFixed(4));

  const badges = section.querySelectorAll<HTMLElement>("[data-process-badge]");
  const count = badges.length;
  badges.forEach((badge, idx) => {
    const threshold = count <= 1 ? 0.1 : idx / (count - 0.65);
    badge.classList.toggle("is-lit", progress >= threshold * 0.82);
  });
}

function updateScrollEffects() {
  const scrollY = window.scrollY || window.pageYOffset || 0;
  const reduced = prefersReducedMotion();

  // 1. Reading progress bar (2px gold scaleX, GPU-composited)
  const progressBar = document.getElementById("reading-progress-bar");
  if (progressBar) {
    if (reduced) {
      progressBar.style.transform = "scaleX(0)";
    } else {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
  }

  // 2. Process progressive gold line & lit step badges
  updateProcessTimeline();

  // 3. Notify subscribers (compact header after 40px)
  scrollCallbacks.forEach((cb) => cb(scrollY));
}

function handleScrollOrResize() {
  if (scrollRaf !== null) return;
  scrollRaf = requestAnimationFrame(() => {
    scrollRaf = null;
    updateScrollEffects();
  });
}

export function initAnimations(): () => void {
  if (typeof window === "undefined") return () => {};

  if (!prefersReducedMotion()) {
    document.documentElement.classList.add("js-anim");
  } else {
    document.documentElement.classList.remove("js-anim");
  }

  if (!initialized) {
    initialized = true;
    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize, { passive: true });
  }

  const mainEl = document.getElementById("main-content") || document.body;
  if (!mutationObserver && "MutationObserver" in window && mainEl) {
    mutationObserver = new MutationObserver(() => {
      if (mutationRaf !== null) return;
      mutationRaf = requestAnimationFrame(() => {
        mutationRaf = null;
        scanAnimations(mainEl);
        updateScrollEffects();
      });
    });
    mutationObserver.observe(mainEl, { childList: true, subtree: true });
  }

  scanAnimations(document);
  updateScrollEffects();
  scheduleSafetyReveal();

  return () => {
    if (scrollRaf !== null) {
      cancelAnimationFrame(scrollRaf);
      scrollRaf = null;
    }
    if (mutationRaf !== null) {
      cancelAnimationFrame(mutationRaf);
      mutationRaf = null;
    }
    if (safetyTimer !== null) {
      window.clearTimeout(safetyTimer);
      safetyTimer = null;
    }
    if (mutationObserver) {
      mutationObserver.disconnect();
      mutationObserver = null;
    }
  };
}
