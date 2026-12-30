"use client";

import { useEffect } from "react";

/**
 * Moves the paper in the story as you scroll. Everything is already in place in the HTML, so without
 * JavaScript or with reduced motion the page is complete and still. GSAP loads only when it will be used.
 */
function StoryMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop: (() => void) | undefined;
    let left = false;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
      .then(([{ gsap }, { ScrollTrigger }]) => {
        if (left) return;
        gsap.registerPlugin(ScrollTrigger);
        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => play(gsap));
        stop = () => mm.revert();
      })
      // The page is complete without it.
      .catch(() => {});

    return () => {
      left = true;
      stop?.();
    };
  }, []);

  return null;
}

function play(gsap: typeof import("gsap").gsap): void {
  const scene = (name: string, start: string, end: string) => ({
    trigger: `[data-scene="${name}"]`,
    start,
    end,
    scrub: 0.4,
    invalidateOnRefresh: true,
  });

  // Four forms are dealt out of one pile, and the three apps and their library spread out.
  for (const name of ["forms", "systems"]) {
    const cards = gsap.utils.toArray<HTMLElement>(`[data-part="${name}"]`);
    gsap.from(cards, {
      x: (_, el: HTMLElement) => cards[0].offsetLeft - el.offsetLeft,
      y: (_, el: HTMLElement) => cards[0].offsetTop - el.offsetTop,
      rotation: (i: number) => i * 3,
      ease: "power1.out",
      stagger: 0.12,
      scrollTrigger: scene(name, "top 85%", "top 50%"),
    });
  }

  // The machine turns and a page comes out.
  gsap
    .timeline({ defaults: { ease: "none" }, scrollTrigger: scene("machine", "top 75%", "bottom 90%") })
    .from('[data-part="page"]', { yPercent: -92 }, 0)
    .fromTo('[data-part="gear"]', { rotation: 0 }, { rotation: 200 }, 0)
    .fromTo('[data-part="gear-back"]', { rotation: 0 }, { rotation: -300 }, 0);

  // The receipt prints.
  gsap.from('[data-part="receipt"]', {
    clipPath: "inset(0% 0% 88% 0%)",
    ease: "none",
    scrollTrigger: scene("receipt", "top 80%", "bottom 95%"),
  });

  // Drawings are sketched in, left to right.
  gsap.utils.toArray<HTMLElement>('[data-scene="sketch"]').forEach((trigger) => {
    gsap.from(trigger.querySelector('[data-part="sketch"]'), {
      clipPath: "inset(0% 85% 0% 0%)",
      ease: "none",
      scrollTrigger: { trigger, start: "top 85%", end: "bottom 85%", scrub: 0.4 },
    });
  });

  // Parallax: the pieces on the wall sit further back, so they drift behind the scroll.
  gsap.utils.toArray<HTMLElement>('[data-part="layer"]').forEach((layer) => {
    gsap.fromTo(
      layer,
      { y: 36 },
      { y: -36, ease: "none", scrollTrigger: { trigger: layer, start: "top bottom", end: "bottom top", scrub: 0.6 } },
    );
  });

  // The paper plane flies off as the hero leaves.
  gsap.to('[data-part="plane"]', {
    x: 60,
    y: -110,
    rotation: -8,
    ease: "none",
    scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: 0.6 },
  });

  // Sikandar looks up from behind the form.
  gsap.from('[data-part="avatar"]', {
    yPercent: 55,
    ease: "power1.out",
    scrollTrigger: scene("contact", "top 85%", "top 60%"),
  });
}

export default StoryMotion;
