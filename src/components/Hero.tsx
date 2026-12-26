"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const hero = heroRef.current;
    if (!hero) return;

    const dome = hero.querySelector(".hero__dome") as HTMLElement | null;
    const slot = hero.querySelector(".hero__slot") as HTMLElement | null;
    if (!dome || !slot) return;

    const g = {
      W: hero.clientWidth,
      H: dome.offsetHeight,
      w: slot.offsetWidth,
      h: slot.offsetHeight,
    };

    const measure = () => {
      g.W = hero.clientWidth;
      g.H = dome.offsetHeight;
      g.w = slot.offsetWidth;
      g.h = slot.offsetHeight;
    };
    measure();

    const from = () =>
      `inset(calc(100% - ${g.h}px) calc(50% - ${g.w / 2}px) 0px calc(50% - ${g.w / 2}px) round ${g.w / 2}px ${g.w / 2}px 0px 0px / ${g.w / 2}px ${g.w / 2}px 0px 0px)`;
    const to = () =>
      `inset(calc(0% - 0px) calc(0% - 0px) 0px calc(0% - 0px) round ${g.W / 2}px ${g.W / 2}px 0px 0px / ${g.H}px ${g.H}px 0px 0px)`;
    const phone = () => g.W < 720;

    const q = (selector: string) => hero.querySelector(selector);

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          defaults: { duration: 1 },
          scrollTrigger: {
            id: "hero:exit",
            trigger: hero,
            start: "bottom bottom",
            end: "bottom 30%",
            scrub: true,
            invalidateOnRefresh: true,
            onRefreshInit: measure,
          },
        })
        .fromTo(dome, { clipPath: from }, { clipPath: to, ease: "none" }, 0)
        .fromTo(
          q(".hero__word--soft"),
          { xPercent: 0, yPercent: 0, scale: 1 },
          {
            xPercent: () => (phone() ? -8 : -12),
            yPercent: -16,
            scale: 0.84,
            ease: "power1.in",
          },
          0
        )
        .fromTo(
          q(".hero__word--life"),
          { xPercent: 0, yPercent: 0, scale: 1 },
          {
            xPercent: () => (phone() ? 8 : 12),
            yPercent: -16,
            scale: 0.84,
            ease: "power1.in",
          },
          0
        )
        .fromTo(
          q(".hero__tag"),
          { y: 0, opacity: 1 },
          { y: -24, opacity: 0, ease: "power1.in" },
          0
        )
        .fromTo(
          q(".hero__group--l"),
          { x: 0, opacity: 1 },
          { x: () => -g.W * 0.3, opacity: 0, ease: "power1.in" },
          0
        )
        .fromTo(
          q(".hero__group--r"),
          { x: 0, opacity: 1 },
          { x: () => g.W * 0.3, opacity: 0, ease: "power1.in" },
          0
        )
        .fromTo(
          q(".hero__photo-frame"),
          { x: 0, y: 0, rotation: 0 },
          {
            x: () => (phone() ? g.W * 0.18 : g.W * 0.07),
            y: () => (phone() ? -40 : -70),
            rotation: 6,
            ease: "power1.in",
          },
          0
        )
        .fromTo(
          q(".hero__lede-inner"),
          { x: 0, y: 0 },
          {
            x: () => (phone() ? 0 : -g.W * 0.05),
            y: () => (phone() ? -40 : -60),
            ease: "power1.in",
          },
          0
        )
        .fromTo(
          q(".hero__lede-inner"),
          { opacity: 1 },
          { opacity: () => (phone() ? 1 : 0), ease: "power1.in", duration: 0.7 },
          0
        );
    }, heroRef);

    const handleResize = () => {
      measure();
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      ctx.revert();
    };
  }, []);

  return (
    <section id="hero" data-8b-section="hero" ref={heroRef}>
      <div className="hero__dome-wrap" aria-hidden="true">
        <div className="hero__dome"></div>
      </div>
      <div className="hero__head">
        <h1 className="hero__mark">
          <span className="u-sr">
            Kwento Aligarh — Digital Marketing &amp; Video Production Agency in Aligarh
          </span>
          <span
            className="hero__visual"
            aria-hidden="true"
            style={{ ["--len" as string]: 6 }}
          >
            <span className="hero__half hero__half--l">
              <span className="hero__word hero__word--soft">kwe</span>
            </span>
            <span className="hero__half hero__half--r">
              <span className="hero__word hero__word--life">
                nt
                <span className="hero__i">
                  o<span className="hero__star"></span>
                </span>
              </span>
            </span>
          </span>
        </h1>
        <p className="hero__tag m-text-3">
          <span>ALIGARH</span>
          <span className="hero__tag-line" aria-hidden="true"></span>
          <span className="hero__tag-text">
            Grab all eyes · Video &amp; Performance Marketing Agency
          </span>
          <span className="hero__tag-line" aria-hidden="true"></span>
          <span>UP 202001</span>
        </p>
      </div>
      <div className="hero__lede">
        <div className="hero__lede-inner">
          <p className="m-text-6">
            #1 Creative &amp; Digital Marketing Agency in Civil Lines, Aligarh. We
            craft fast-paced Reels, ad films, UGC &amp; Aligarh Local SEO that
            make ambitious brands unforgettable.
          </p>
          <div className="hero__actions">
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Start a Project</span>
            </a>
            <a className="m-link" href="#week">
              See our services
            </a>
          </div>
        </div>
      </div>
      <figure className="hero__photo">
        <div className="hero__photo-frame">
          <img
            src="https://assets.mixkit.co/videos/46353/46353-thumb-720-2.jpg"
            alt="Film director and cinematographer framing a commercial shoot in our studio"
            width={1280}
            height={720}
            fetchPriority="high"
          />
        </div>
      </figure>
      <div className="hero__swatches" aria-hidden="true">
        <ul className="hero__group hero__group--l">
          <li className="hero__swatch">
            <span className="hero__chip"></span>
          </li>
          <li className="hero__swatch">
            <span className="hero__chip"></span>
          </li>
          <li className="hero__swatch">
            <span className="hero__chip"></span>
          </li>
        </ul>
        <span className="hero__slot"></span>
        <ul className="hero__group hero__group--r">
          <li className="hero__swatch">
            <span className="hero__chip"></span>
          </li>
          <li className="hero__swatch">
            <span className="hero__chip"></span>
          </li>
          <li className="hero__swatch">
            <span className="hero__chip"></span>
          </li>
        </ul>
      </div>
    </section>
  );
}
