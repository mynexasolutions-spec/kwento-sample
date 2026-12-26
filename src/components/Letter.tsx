"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Letter() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const motto = section.querySelector<HTMLElement>(".letter__motto");
    const signature = section.querySelector<HTMLElement>(".letter__signature");
    const portrait = section.querySelector<HTMLElement>(".letter__portrait");
    const sheet = section.querySelector<HTMLElement>(".letter__sheet");

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (signature) {
        gsap
          .timeline({
            scrollTrigger: {
              id: "letter:signature",
              trigger: signature,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          })
          .fromTo(
            signature,
            {
              clipPath: "inset(-40% 100% -40% -10%)",
              opacity: 0.7,
            },
            {
              clipPath: "inset(-40% -10% -40% -10%)",
              opacity: 1,
              duration: 1.8,
              ease: "power2.inOut",
            }
          );
      }

      if (portrait) {
        gsap
          .timeline({
            scrollTrigger: {
              id: "letter:portrait",
              trigger: portrait,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          })
          .fromTo(
            portrait,
            { y: 50, scale: 0.95, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 1.2,
              ease: "expo.out",
            }
          );
      }

      if (sheet) {
        gsap
          .timeline({
            scrollTrigger: {
              id: "letter:sheet",
              trigger: sheet,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          })
          .fromTo(
            sheet,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.1,
              ease: "power2.out",
            }
          );
      }

      if (motto) {
        gsap
          .timeline({
            scrollTrigger: {
              id: "letter:exit",
              trigger: section,
              start: "bottom bottom",
              end: "bottom 25%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .fromTo(
            motto,
            { x: 0 },
            {
              x: () =>
                window.innerWidth * (window.innerWidth < 600 ? 0.18 : 0.25),
              ease: "none",
            }
          );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="letter"
      data-8b-section="letter"
      ref={sectionRef}
      style={{ backgroundColor: "var(--color-1)", position: "relative" }}
    >
      <div className="letter__layout">
        <div className="letter__portrait m-arch">
          <img
            src="https://assets.mixkit.co/videos/2963/2963-thumb-720-0.jpg"
            alt="Creative Director at Kwento Aligarh studio in Civil Lines"
            width={1280}
            height={720}
            loading="lazy"
          />
        </div>
        <div className="letter__sheet m-surface-4">
          <h2 className="m-text-2">
            Dear <b>founders,</b>
          </h2>
          <div className="letter__body">
            <p>
              Aligarh has never lacked ambition—from heritage brass &amp; lock
              exporters in Tala Nagri to thriving cafes, jewellers, and clinics
              along Ramghat Road and Civil Lines. What was missing was creative
              execution that matched Delhi and Mumbai standards right here at
              home.
            </p>
            <p>
              Five years and 300+ brand campaigns later—drawing from our Kwento
              video playbook across Delhi, Mumbai &amp; Bengaluru—we bring fast-paced
              Reels, commercial ad films, 500+ UGC creators, and #1 Aligarh Local
              SEO together under one roof.
            </p>
            <p>Let&apos;s make your brand impossible to scroll past.</p>
          </div>
          <div className="letter__sign">
            <p
              className="letter__signature m-text-5"
              data-8b-motion="ink"
              style={{
                display: "inline-block",
                willChange: "clip-path, opacity",
              }}
            >
              Zayan
            </p>
            <p className="m-text-3">Zayan Siddiqui · Creative Head, Aligarh</p>
          </div>
        </div>
      </div>
      <p
        className="letter__motto m-text-2"
        aria-hidden="true"
        style={{ ["--len" as string]: 14 }}
      >
        Grab <b>all eyes.</b>
      </p>
    </section>
  );
}
