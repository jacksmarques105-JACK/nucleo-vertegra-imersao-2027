"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const revealSelector = [
  "h1", "h2", ".eyebrow", ".hero-subtitle", ".hero-description",
  ".hero-actions", ".hero-art", ".event-fact", ".intro-copy > p",
  ".section-heading > p", ".journey-item", ".notion-note", ".community-visual",
  ".community-copy > p:not(.eyebrow)", ".community-copy > .button",
  ".brand-grid > div > p:not(.eyebrow)", ".brand-grid > div > .text-link", ".testimonial",
  ".enrollment-copy > p:not(.eyebrow)", ".simple-list", ".enrollment-card",
  ".faq-grid > div:first-child > p:not(.eyebrow)", ".faq-list",
  ".calendar-callout-inner > div > p:not(.eyebrow)", ".calendar-callout-inner > .button",
  ".calendar-hero > .container > p:not(.eyebrow)", ".calendar-heading > p", ".upcoming-months",
].join(",");

function motionFor(element: HTMLElement) {
  const fade = [{ opacity: 0 }, { opacity: 1 }];
  if (element.matches("h1,h2")) return {
    kind: "title", duration: 1150,
    frames: [
      { opacity: 0, clipPath: "inset(0 0 100% 0)", transform: "translate3d(0, 16px, 0)" },
      { opacity: 1, clipPath: "inset(0 0 0% 0)", transform: "none" },
    ],
  };
  if (element.matches(".hero-art")) return {
    kind: "hero-art", duration: 1500,
    frames: [{ opacity: 0, transform: "translate3d(0, 18px, 0) scale(.965)" }, { opacity: 1, transform: "none" }],
  };
  if (element.matches(".community-visual")) return {
    kind: "connections", duration: 1450,
    frames: [{ opacity: 0, transform: "rotate(-4deg) scale(.97)" }, { opacity: 1, transform: "none" }],
  };
  if (element.matches(".enrollment-card,.upcoming-months")) return {
    kind: "card", duration: 1250,
    frames: [{ opacity: 0, transform: "translate3d(0, 14px, 0) scale(.985)" }, { opacity: 1, transform: "none" }],
  };
  if (element.matches(".journey-item")) return {
    kind: "journey", duration: 1150,
    frames: [{ opacity: 0, transform: "translate3d(0, 22px, 0)" }, { opacity: 1, transform: "none" }],
  };
  if (element.matches(".testimonial")) return {
    kind: "quote", duration: 1300,
    frames: [{ opacity: 0, transform: "translate3d(12px, 0, 0)" }, { opacity: 1, transform: "none" }],
  };
  if (element.matches(".hero-actions,.button,.notion-note")) return {
    kind: "invitation", duration: 1000,
    frames: [{ opacity: 0, transform: "translate3d(0, 8px, 0)" }, { opacity: 1, transform: "none" }],
  };
  return { kind: element.matches(".eyebrow") ? "eyebrow" : "copy", duration: element.matches(".eyebrow") ? 850 : 1200, frames: fade };
}

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window) || !("animate" in Element.prototype)) return;

    const elements = [...document.querySelectorAll<HTMLElement>(`main :is(${revealSelector})`)]
      .filter(element => !element.parentElement?.closest(revealSelector));
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Explicit preview mode lets the owner evaluate full motion without changing OS settings.
    const fullPreview = new URLSearchParams(window.location.search).get("motion") === "full";
    const animations = new Map<HTMLElement, Animation>();
    const completed = new WeakSet<HTMLElement>();

    const show = (element: HTMLElement, instant = false) => {
      if (completed.has(element)) return;
      completed.add(element);
      element.removeAttribute("data-reveal-pending");
      if (instant) return;

      const siblings = elements.filter(item => item.parentElement === element.parentElement);
      const delay = Math.min(siblings.indexOf(element), 3) * 80;
      const motion = motionFor(element);
      const reduced = media.matches && !fullPreview;
      element.dataset.revealKind = motion.kind;
      const animation = element.animate(reduced ? [{ opacity: 0 }, { opacity: 1 }] : motion.frames, {
        duration: reduced ? 800 : motion.duration,
        delay,
        easing: "cubic-bezier(0.23, 1, 0.32, 1)",
        fill: "backwards",
      });
      animations.set(element, animation);
      animation.onfinish = () => animations.delete(element);
    };

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        show(element);
        observer.unobserve(element);
      }
    }, { threshold: 0, rootMargin: "0px 0px -48px 0px" });

    // Mark only below-screen content as pending; server-rendered copy stays readable.
    const positions = elements.map(element => ({ element, rect: element.getBoundingClientRect() }));
    for (const { element, rect } of positions) {
      if (rect.bottom <= 0) show(element, true);
      else if (rect.top < window.innerHeight - 48) show(element);
      else {
        element.setAttribute("data-reveal-pending", "");
        observer.observe(element);
      }
    }

    const onFocus = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      for (const element of elements) {
        if (!element.contains(event.target)) continue;
        show(element, true);
        animations.get(element)?.cancel();
        animations.delete(element);
        observer.unobserve(element);
      }
    };

    const onMotionChange = () => {
      // A live preference change immediately restores all content.
      for (const element of elements) {
        show(element, true);
        animations.get(element)?.cancel();
      }
      animations.clear();
      observer.disconnect();
    };

    document.addEventListener("focusin", onFocus);
    media.addEventListener("change", onMotionChange);
    return () => {
      observer.disconnect();
      document.removeEventListener("focusin", onFocus);
      media.removeEventListener("change", onMotionChange);
      for (const element of elements) element.removeAttribute("data-reveal-pending");
      for (const animation of animations.values()) animation.cancel();
    };
  }, [pathname]);

  return null;
}
