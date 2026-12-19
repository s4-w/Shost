// Lightweight, zero-dependency animation engine (progressive enhancement).
// - Adds `js-anim` on <html> only when JS runs and prefers-reduced-motion is not `reduce`.
// - Uses ONE shared IntersectionObserver for scroll reveals, curtains, headings, stars, and counters.
// - Uses ONE passive scroll listener throttled with requestAnimationFrame for:
//   reading progress bar, hero parallax (desktop >= 768px, max 60px),
//   process progress line & lit badges, and sticky header state.
// - Mouse-only effects (3D card tilt, gold spotlight, magnetic CTAs) are strictly gated
//   to `(hover: hover) and (pointer: fine)` and throttled with requestAnimationFrame.

const ORIGINAL_COUNTER_TEXT = new WeakMap<HTMLElement, string>();
const COUNTED_ELEMENTS = new WeakSet<HTMLElement>();
const OBSERVED_ELEMENTS = new WeakSet<HTMLElement>();
const INTERACTIVE_BOUND = new WeakSet<HTMLElement>();

let sharedObserver: IntersectionObserver | null = null;
let mutationObserver: MutationObserver | null = null;
let mutationRaf: number | null = null;
let scrollRaf: number | null = null;
let pointerRaf: number | null = null;
let initialized = false;

const scrollCallbacks = new Set<(scrollY: number) => void>();

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function hasFinePointer(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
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
  const duration = 1100;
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

  el.classList.add("is-revealing");
  requestAnimationFrame(() => {
    el.classList.add("is-visible");
  });

  const handleEnd = (e: TransitionEvent) => {
    if (e.propertyName === "transform" || e.propertyName === "opacity" || e.propertyName === "clip-path") {
      el.classList.remove("is-revealing");
      el.classList.add("is-settled");
      el.removeEventListener("transitionend", handleEnd);
    }
  };
  el.addEventListener("transitionend", handleEnd);

  const delayAttr = el.style.getPropertyValue("--reveal-delay");
  const delayMs = delayAttr ? parseInt(delayAttr, 10) || 0 : 0;
  window.setTimeout(() => {
    el.classList.remove("is-revealing");
    el.classList.add("is-settled");
    el.removeEventListener("transitionend", handleEnd);
  }, 1050 + delayMs);
}

function bindTiltCard(card: HTMLElement) {
  if (INTERACTIVE_BOUND.has(card)) return;
  INTERACTIVE_BOUND.add(card);

  let latestEvent: PointerEvent | null = null;

  const applyTilt = () => {
    pointerRaf = null;
    if (!latestEvent) return;
    const rect = card.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const x = latestEvent.clientX - rect.left;
    const y = latestEvent.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;

    const rotateY = (px - 0.5) * 10; // -5deg to +5deg
    const rotateX = (0.5 - py) * 10; // -5deg to +5deg

    card.style.setProperty("--x", `${x.toFixed(1)}px`);
    card.style.setProperty("--y", `${y.toFixed(1)}px`);
    card.style.setProperty("--spot-opacity", "1");
    card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -6px, 0)`;
  };

  card.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      latestEvent = e;
      card.classList.add("is-tilting");
      if (pointerRaf === null) {
        pointerRaf = requestAnimationFrame(applyTilt);
      }
    },
    { passive: true }
  );

  card.addEventListener(
    "pointerleave",
    () => {
      latestEvent = null;
      card.classList.remove("is-tilting");
      card.style.setProperty("--spot-opacity", "0");
      card.style.transform = "";
    },
    { passive: true }
  );
}

function bindMagneticBtn(btn: HTMLElement) {
  if (INTERACTIVE_BOUND.has(btn)) return;
  INTERACTIVE_BOUND.add(btn);

  let magRaf: number | null = null;
  let latestEvent: PointerEvent | null = null;

  const applyMag = () => {
    magRaf = null;
    if (!latestEvent) return;
    const rect = btn.getBoundingClientRect();
    const dx = ((latestEvent.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 8;
    const dy = ((latestEvent.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * 8;
    const cx = Math.max(-8, Math.min(8, dx));
    const cy = Math.max(-8, Math.min(8, dy));
    btn.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
  };

  btn.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      latestEvent = e;
      btn.classList.add("is-magnetic-active");
      if (magRaf === null) {
        magRaf = requestAnimationFrame(applyMag);
      }
    },
    { passive: true }
  );

  btn.addEventListener(
    "pointerleave",
    () => {
      latestEvent = null;
      btn.classList.remove("is-magnetic-active");
      btn.style.transform = "";
    },
    { passive: true }
  );
}

function bindMarqueeSlowdown(marquee: HTMLElement) {
  if (INTERACTIVE_BOUND.has(marquee)) return;
  INTERACTIVE_BOUND.add(marquee);

  const track = marquee.querySelector<HTMLElement>(".marquee-track");
  if (!track || typeof track.getAnimations !== "function") return;

  const setRate = (rate: number) => {
    track.getAnimations().forEach((anim) => {
      try {
        anim.playbackRate = rate;
      } catch {
        // Fallback silently
      }
    });
  };

  marquee.addEventListener("pointerenter", () => setRate(0.32), { passive: true });
  marquee.addEventListener("pointerleave", () => setRate(1), { passive: true });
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
          el.hasAttribute("data-img-curtain") ||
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
      rootMargin: "0px 0px -48px 0px",
      threshold: 0.08,
    }
  );

  return sharedObserver;
}

const OBSERVE_SELECTOR =
  "[data-reveal], [data-countup], [data-img-curtain], [data-heading-mask], [data-gold-rule], [data-star-group]";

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

  const reduced = prefersReducedMotion();

  if (reduced) {
    root.querySelectorAll<HTMLElement>(OBSERVE_SELECTOR).forEach((el) => {
      el.classList.add("is-visible", "is-settled");
    });
    return;
  }

  // Bind mouse-only premium effects on fine-pointer desktops
  if (hasFinePointer()) {
    root.querySelectorAll<HTMLElement>("[data-tilt-card]").forEach(bindTiltCard);
    root.querySelectorAll<HTMLElement>("[data-magnetic-btn]").forEach(bindMagneticBtn);
    root.querySelectorAll<HTMLElement>("[data-marquee]").forEach(bindMarqueeSlowdown);
  }

  const observer = getSharedObserver();
  const targets = root.querySelectorAll<HTMLElement>(OBSERVE_SELECTOR);

  targets.forEach((el) => {
    if (OBSERVED_ELEMENTS.has(el)) return;
    OBSERVED_ELEMENTS.add(el);

    if (!observer) {
      el.classList.add("is-visible", "is-settled");
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
      if (el.hasAttribute("data-countup")) {
        animateCounter(el);
      } else {
        revealElement(el);
      }
      return;
    }

    if (rect.bottom <= 0) {
      el.classList.add("is-visible", "is-settled");
      if (el.hasAttribute("data-countup")) COUNTED_ELEMENTS.add(el);
      return;
    }

    observer.observe(el);
  });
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

  // 3. Process progressive gold line & lit step badges
  updateProcessTimeline();

  // 4. Notify subscribers (e.g. Navbar compact state after 40px)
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

  return () => {
    if (scrollRaf !== null) {
      cancelAnimationFrame(scrollRaf);
      scrollRaf = null;
    }
    if (pointerRaf !== null) {
      cancelAnimationFrame(pointerRaf);
      pointerRaf = null;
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
