"use client";
import { useEffect } from "react";
export function Motion() {
  useEffect(() => {
    if (
      !matchMedia(
        "(prefers-reduced-motion: no-preference) and (min-width: 760px)",
      ).matches
    )
      return;
    let alive = true,
      clean = () => {};
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
      .then(([{ gsap }, { ScrollTrigger }]) => {
        if (!alive) return;
        gsap.registerPlugin(ScrollTrigger);
        const scope = gsap.context(() => {
          gsap
            .timeline()
            .from(".hero-copy > *", {
              y: 12,
              opacity: 0.65,
              stagger: 0.07,
              duration: 0.65,
            })
            .from(".hero-photo", { scale: 1.04, duration: 1.05 }, 0);
          gsap.to(".philosophy-image img", {
            scale: 1.09,
            scrollTrigger: { trigger: ".philosophy-image", scrub: true },
          });
          gsap.from(".studio-band .orb", {
            scale: 0.83,
            rotate: -9,
            scrollTrigger: { trigger: ".studio-band", scrub: true },
          });
        });
        clean = () => scope.revert();
      })
      .catch(() => {});
    return () => {
      alive = false;
      clean();
    };
  }, []);
  return null;
}
