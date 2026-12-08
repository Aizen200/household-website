"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Hemra masked line-by-line text reveal:
 * Wraps words in overflow-hidden spans, waits one painted frame so initial
 * translateY(115%) commits, then animates each visual line to 0% at 1s
 * cubic-bezier(.22, 1, .36, 1) staggered by 80ms per line.
 */
interface LineRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function LineReveal({
  children,
  className = "",
  delay = 0,
}: LineRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      const raf = window.requestAnimationFrame(() => setReady(true));
      return () => window.cancelAnimationFrame(raf);
    }

    const restorations: Array<{ orig: Text; nodes: Node[] }> = [];
    const wordInners: HTMLSpanElement[] = [];

    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const textNodes: Text[] = [];
    while (walker.nextNode()) {
      textNodes.push(walker.currentNode as Text);
    }

    for (const node of textNodes) {
      const value = node.nodeValue || "";
      if (!value.trim() || !node.parentNode) continue;

      const createdNodes: Node[] = [];
      value.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          createdNodes.push(document.createTextNode(part));
          return;
        }
        const mask = document.createElement("span");
        mask.style.cssText =
          "display:inline-block;overflow:hidden;vertical-align:top;padding:0.06em 0 0.14em;margin:-0.06em 0 -0.14em";
        const inner = document.createElement("span");
        inner.style.cssText =
          "display:inline-block;transform:translate3d(0,115%,0);will-change:transform";
        inner.textContent = part;
        mask.appendChild(inner);
        wordInners.push(inner);
        createdNodes.push(mask);
      });

      const parent = node.parentNode;
      createdNodes.forEach((n) => parent.insertBefore(n, node));
      parent.removeChild(node);
      restorations.push({ orig: node, nodes: createdNodes });
    }

    let cleanupTimer: ReturnType<typeof setTimeout> | undefined;
    let observer: IntersectionObserver | undefined;
    let raf2 = 0;

    const restore = () => {
      for (const { orig, nodes } of restorations) {
        const first = nodes[0];
        if (first && first.parentNode) {
          first.parentNode.insertBefore(orig, first);
          nodes.forEach((n) => n.parentNode && n.parentNode.removeChild(n));
        }
      }
      restorations.length = 0;
    };

    const getLineIndices = () => {
      const lineTops: number[] = [];
      return wordInners.map((inner) => {
        const top = Math.round(
          inner.parentElement!.getBoundingClientRect().top
        );
        let idx = lineTops.findIndex((t) => Math.abs(t - top) < 6);
        if (idx < 0) {
          lineTops.push(top);
          idx = lineTops.length - 1;
        }
        return idx;
      });
    };

    const trigger = () => {
      const lineIndices = getLineIndices();
      wordInners.forEach((inner, i) => {
        inner.style.transition = `transform 1s cubic-bezier(.22,1,.36,1) ${
          delay + lineIndices[i] * 0.08
        }s`;
        inner.style.transform = "translate3d(0,0%,0)";
      });
      const totalMs =
        (delay + Math.max(0, ...lineIndices) * 0.08 + 1.15) * 1000;
      cleanupTimer = setTimeout(restore, totalMs);
    };

    // Paint initial translateY(115%) first before observing / triggering
    const raf1 = window.requestAnimationFrame(() => {
      setReady(true);
      raf2 = window.requestAnimationFrame(() => {
        observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                trigger();
                observer?.disconnect();
              }
            }
          },
          { threshold: 0.01, rootMargin: "0px 0px -6% 0px" }
        );
        observer.observe(el);
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      observer?.disconnect();
      if (cleanupTimer) clearTimeout(cleanupTimer);
      restore();
    };
  }, [delay]);

  return (
    <div
      ref={ref}
      style={{ visibility: ready ? "visible" : "hidden" }}
      className={className}
    >
      {children}
    </div>
  );
}

/**
 * Hemra card & section appear transition (y 40px -> 0, 1.1s, [0.22, 1, 0.36, 1])
 */
interface RevealProps {
  children: ReactNode;
  className?: string;
  yOffset?: number;
  durationMs?: number;
  delayMs?: number;
}

export function Reveal({
  children,
  className = "",
  yOffset = 40,
  durationMs = 1100,
  delayMs = 0,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      const raf = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(raf);
    }

    let observer: IntersectionObserver | undefined;
    const raf = window.requestAnimationFrame(() => {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setVisible(true);
              observer?.unobserve(el);
            }
          }
        },
        { threshold: 0.12 }
      );
      observer.observe(el);
    });

    return () => {
      window.cancelAnimationFrame(raf);
      observer?.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionProperty: "opacity, transform",
        transitionDuration: `${durationMs}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        transitionDelay: `${delayMs}ms`,
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translate3d(0, 0, 0)"
          : `translate3d(0, ${yOffset}px, 0)`,
        willChange: "transform, opacity",
      }}
      className={className}
    >
      {children}
    </div>
  );
}

/**
 * Hemra hero delayed sub-caption appear (delay 0.85s, duration 1.2s, y 12px -> 0)
 */
export function HeroAppear({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => setShown(true));
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, []);

  return (
    <div
      style={{
        transitionProperty: "opacity, transform",
        transitionDuration: "900ms",
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        transitionDelay: "260ms",
        opacity: shown ? 1 : 0.001,
        transform: shown ? "translate3d(0, 0, 0)" : "translate3d(0, 14px, 0)",
        willChange: "transform, opacity",
      }}
      className={className}
    >
      {children}
    </div>
  );
}

/**
 * Hemra scroll-linked percentage parallax:
 * - hero mode: 0% -> +percent% across scroll, plus smooth initial settle scale
 * - section/card mode: -percent% -> +percent% across viewport
 */
interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  percent?: number;
  baseScale?: number;
  isHero?: boolean;
  fillParent?: boolean;
}

export function ParallaxFrame({
  children,
  className = "",
  percent = 10,
  baseScale = 1.2,
  isHero = false,
  fillParent = false,
}: ParallaxFrameProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      inner.style.transform = "translate3d(0, 0, 0) scale(1)";
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = outer.getBoundingClientRect();
      const vh = window.innerHeight || 1;

      let pct = 0;
      if (isHero) {
        const raw = rect.height > 0 ? -rect.top / rect.height : 0;
        const clamped = Math.max(0, Math.min(1, raw));
        pct = clamped * percent;
      } else {
        const total = vh + rect.height;
        const raw = total > 0 ? (vh - rect.top) / total : 0.5;
        const clamped = Math.max(0, Math.min(1, raw));
        pct = -percent + clamped * (percent * 2);
      }

      inner.style.transform = `translate3d(0, ${pct.toFixed(2)}%, 0) scale(${baseScale})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [percent, baseScale, isHero]);

  return (
    <div
      ref={outerRef}
      className={`${fillParent ? "absolute inset-0" : "relative"} overflow-hidden ${className}`}
    >
      <div
        ref={innerRef}
        style={{
          transform: `translate3d(0, ${isHero ? "0%" : `-${percent}%`}, 0) scale(${baseScale})`,
          willChange: "transform",
        }}
        className="absolute inset-0"
      >
        {children}
      </div>
    </div>
  );
}
