"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function SiteEffects() {
  const pathname = usePathname();

  useEffect(() => {
    document.body.classList.add("is-ready");

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let io: IntersectionObserver | undefined;
    if (!prefersReduced) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            el.classList.add("is-in");
            io?.unobserve(el);
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
      );
    }

    const bindTargets = () => {
      const revealEls = Array.from(
        document.querySelectorAll<HTMLElement>("[data-reveal], [data-mask]")
      );
      revealEls.forEach((el) => {
        if (el.hasAttribute("data-reveal")) {
          el.classList.add("reveal");
        }
        if (prefersReduced) {
          el.classList.add("is-in");
        } else if (!el.classList.contains("is-in")) {
          io?.observe(el);
        }
      });
    };

    bindTargets();

    const mo = new MutationObserver(() => {
      bindTargets();
    });
    mo.observe(document.body, { childList: true, subtree: true });

    const parallaxEls = Array.from(
      document.querySelectorAll<HTMLElement>("[data-parallax]")
    );
    let ticking = false;
    const updateParallax = () => {
      const vh = window.innerHeight;
      parallaxEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -100 || rect.top > vh + 100) return;
        const speed = parseFloat(el.dataset.parallax || "0.1") || 0.1;
        const offset = (rect.top + rect.height / 2 - vh / 2) * speed;
        el.style.transform = `translate3d(0, ${(-offset).toFixed(1)}px, 0)`;
      });
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking && !prefersReduced && parallaxEls.length > 0) {
        ticking = true;
        window.requestAnimationFrame(updateParallax);
      }
    };

    if (!prefersReduced && parallaxEls.length > 0) {
      updateParallax();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
    }

    return () => {
      mo.disconnect();
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return null;
}
