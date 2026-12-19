// Lightweight, zero-dependency animation engine (progressive enhancement).
// - Adds `js-anim` on <html> only when JS runs and prefers-reduced-motion is not `reduce`.
// - Uses ONE shared IntersectionObserver for scroll reveals and animated counters.
// - Uses ONE passive scroll listener throttled with requestAnimationFrame for:
//   reading progress bar, hero parallax (desktop >= 768px, max 60px), and sticky header state.

const ORIGINAL_COUNTER_TEXT = new WeakMap<HTMLElement, string>();
const COUNTED_ELEMENTS = new WeakSet<HTMLElement>();
const OBSERVED_ELEMENTS = new WeakSet<HTMLElement>();

let sharedObserver: IntersectionObserver | null = null;
let mutationObserver: MutationObserver | null = null;
let mutationRaf: number | null = null;
let scrollRaf: number | null = null;
let initialized = false;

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

  // Match first numeric token (supports optional decimal `.` or `,`)
  const match = originalText.match(/(\d+(?:[.,]\d+)?)/);
  if (!match || match.index === undefined) return;

  const numStr = match[1];
  const separator = numStr.includes(",") ? "," : numStr.includes(".") ? "." : "";
  const decimals = separator ? numStr.split(separator)[1].length : 0;
  const target = parseFloat(numStr.replace(",", "."));
  if (!Number.isFinite(target) || target === 0) return;

  const prefix = originalText.slice(0, match.index);
  const suffix = originalText.slice(match.index + numStr.length);
  const duration = 1100;
  const startTime = performance.now();

  const step = (now: number) => {
    const progress = Math.min((now - startTime) / duration, 1);
    // Ease-out cubic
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

  el.classList.add("is-revealing");
  // Trigger transition on next frame so initial state is committed
  requestAnimationFrame(() => {
    el.classList.add("is-visible");
  });

  const handleEnd = (e: TransitionEvent) => {
    if (e.propertyName === "transform" || e.propertyName === "opacity") {
      el.classList.remove("is-revealing");
      el.classList.add("is-settled");
      el.removeEventListener("transitionend", handleEnd);
    }
  };
  el.addEventListener("transitionend", handleEnd);

  // Safety fallback to guarantee will-change cleanup even if transitionend doesn't fire
  const delayAttr = el.style.getPropertyValue("--reveal-delay");
  const delayMs = delayAttr ? parseInt(delayAttr, 10) || 0 : 0;
  window.setTimeout(() => {
    el.classList.remove("is-revealing");
    el.classList.add("is-settled");
    el.removeEventListener("transitionend", handleEnd);
  }, 850 + delayMs);
}

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) return null;
  if (sharedObserver) return sharedObserver;

  sharedObserver = new IntersectionObserver(
    (entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;

        if (el.hasAttribute("data-reveal")) {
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
      rootMargin: "0px 0px -48px 0px",
      threshold: 0.08,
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
    root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      el.classList.add("is-visible", "is-settled");
    });
    return;
  }

  const observer = getSharedObserver();
  const targets = root.querySelectorAll<HTMLElement>("[data-reveal], [data-countup]");

  targets.forEach((el) => {
    if (OBSERVED_ELEMENTS.has(el)) return;
    OBSERVED_ELEMENTS.add(el);

    if (!observer) {
      if (el.hasAttribute("data-reveal")) el.classList.add("is-visible", "is-settled");
      return;
    }

    // If element is already above or inside the viewport on initial scan, reveal immediately
    // (preserves smooth entrance without leaving scrolled-past content hidden).
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
      if (el.hasAttribute("data-reveal")) revealElement(el);
      if (el.hasAttribute("data-countup")) animateCounter(el);
      return;
    }

    if (rect.bottom <= 0) {
      if (el.hasAttribute("data-reveal")) el.classList.add("is-visible", "is-settled");
      if (el.hasAttribute("data-countup")) COUNTED_ELEMENTS.add(el);
      return;
    }

    observer.observe(el);
  });
}

function updateScrollEffects() {
  const scrollY = window.scrollY || window.pageYOffset || 0;
  const reduced = prefersReducedMotion();

  // 1. Reading progress bar (2px gold scaleX)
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

  // 2. Hero background parallax (desktop >= 768px only, max 60px)
  const parallaxEl = document.querySelector<HTMLElement>("[data-hero-parallax]");
  if (parallaxEl) {
    if (reduced || window.innerWidth < 768) {
      if (parallaxEl.style.transform) {
        parallaxEl.style.transform = "";
        parallaxEl.style.willChange = "";
      }
    } else {
      const offset = Math.min(Math.max(scrollY * 0.14, 0), 60);
      parallaxEl.style.willChange = scrollY < 900 ? "transform" : "";
      parallaxEl.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.06)`;
    }
  }

  // 3. Notify subscribers (e.g. Navbar compact state after 40px)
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

  // Observe dynamically mounted routes & lazy chunks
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

  return () => {
    if (scrollRaf !== null) {
      cancelAnimationFrame(scrollRaf);
      scrollRaf = null;
    }
    if (mutationRaf !== null) {
      cancelAnimationFrame(mutationRaf);
      mutationRaf = null;
    }
    if (mutationObserver) {
      mutationObserver.disconnect();
      mutationObserver = null;
    }
  };
}
