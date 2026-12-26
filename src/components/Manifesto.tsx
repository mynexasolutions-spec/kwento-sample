"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const ground = section.querySelector(".manifesto__ground") as HTMLElement | null;
    const inner = section.querySelector(".manifesto__inner") as HTMLElement | null;
    const text = section.querySelector(".manifesto__text") as HTMLElement | null;
    if (!ground || !inner || !text) return;

    const slot = document.querySelector("#hero .hero__slot") as HTMLElement | null;
    let half = slot ? slot.offsetWidth / 2 : 32;

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            id: "manifesto:entry",
            trigger: section,
            start: "top bottom",
            end: "top 30%",
            scrub: true,
            invalidateOnRefresh: true,
            onRefreshInit: () => {
              if (slot) half = slot.offsetWidth / 2;
            },
          },
        })
        .fromTo(
          ground,
          {
            clipPath: () =>
              `inset(0px calc(50% - ${half}px) 0px calc(50% - ${half}px))`,
          },
          {
            clipPath: "inset(0px calc(0% - 0px) 0px calc(0% - 0px))",
            ease: "none",
            duration: 1,
          },
          0
        )
        .fromTo(
          inner,
          { y: () => window.innerHeight * 0.16 },
          { y: 0, ease: "none", duration: 1 },
          0
        )
        .fromTo(
          inner,
          { opacity: 0 },
          { opacity: 1, ease: "power1.out", duration: 0.2 },
          0.8
        );

      const boldSpans = Array.from(text.querySelectorAll("b")) as HTMLElement[];

      gsap
        .timeline({
          scrollTrigger: {
            id: "manifesto:read",
            trigger: section,
            start: () => `top+=${text.offsetTop}px 80%`,
            end: () => `top+=${text.offsetTop + text.offsetHeight}px 45%`,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        })
        .fromTo(
          text,
          { fontWeight: 200 },
          { fontWeight: 300, duration: 1, ease: "power2.out" },
          0
        )
        .fromTo(
          boldSpans,
          { color: "var(--color-1)" },
          { color: "var(--color-4)", duration: 0.8, stagger: 0.15, ease: "none" },
          0.2
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="manifesto" data-8b-section="manifesto" ref={sectionRef}>
      <div className="manifesto__ground" aria-hidden="true"></div>
      <div className="manifesto__inner">
        <h2 className="m-rule" data-8b-motion="rule">
          <span className="m-rule__line" aria-hidden="true"></span>
          <span className="m-rule__label">The Kwento Aligarh principle</span>
          <span className="m-rule__line" aria-hidden="true"></span>
        </h2>
        <p className="manifesto__text m-text-2">
          {`We shape how bold brands are perceived. `}
          <b>{`25M+ views generated.`}</b>
          {` `}
          <b>{`88% retention.`}</b>
          {` Merging Delhi-Mumbai production aesthetics with local execution in Civil Lines & Ramghat Road, we build Reels, ad films, and Local SEO engines for Aligarh brands ready to `}
          <b>{`own Google & the feed.`}</b>
        </p>
        <div className="manifesto__foot">
          <p className="manifesto__note">
            300+ projects completed · 200+ happy clients · 5+ years crafting videos &amp; performance campaigns across Aligarh, Delhi &amp; Mumbai.
          </p>
          <a className="m-link" href="#letter">
            Read our creative note
          </a>
        </div>
      </div>
    </section>
  );
}
