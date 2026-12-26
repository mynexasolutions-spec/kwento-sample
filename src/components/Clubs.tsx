"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Clubs() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const tiles = Array.from(
      section.querySelectorAll(".clubs__tile")
    ) as HTMLElement[];

    const ctx = gsap.context(() => {
      tiles.forEach((tile, index) => {
        gsap
          .timeline({
            scrollTrigger: {
              id: `effect:setdown:clubs:${index + 1}`,
              trigger: tile,
              start: "top 88%",
              once: true,
            },
          })
          .from(tile, {
            y: 90,
            rotation: index % 2 ? 5 : -5,
            scale: 0.94,
            duration: 1.3,
            ease: "expo.out",
          })
          .from(tile, { opacity: 0, duration: 0.45, ease: "none" }, 0);
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="clubs"
      data-8b-section="clubs"
      ref={sectionRef}
      style={{ backgroundColor: "var(--color-1)", position: "relative" }}
    >
      <div className="clubs__head">
        <h2 className="m-text-2">
          Four pillars, <b>one agency</b>
        </h2>
        <p className="m-text-6">
          Built for ambitious Aligarh &amp; Indian D2C brands. Every campaign
          blends cinema production with measurable Search &amp; Meta performance.
        </p>
      </div>
      <ul className="clubs__grid">
        <li className="clubs__tile m-surface">
          <span className="clubs__mono" aria-hidden="true">
            R<span className="clubs__seal">kwento</span>
          </span>
          <h3 className="m-text-4">
            Reels <b>Lab</b>
          </h3>
          <p className="clubs__when m-text-3">25M+ Views · 88% Retention</p>
          <p className="clubs__text">
            Fast-paced vertical video production blending style, sharp hooks,
            and timeless storytelling with 98% client satisfaction.
          </p>
        </li>
        <li className="clubs__tile m-surface-2">
          <span className="clubs__mono" aria-hidden="true">
            A<span className="clubs__seal">kwento</span>
          </span>
          <h3 className="m-text-4">
            Ad <b>Films</b>
          </h3>
          <p className="clubs__when m-text-3">150+ Clients · Commercial Grade</p>
          <p className="clubs__text">
            High-impact commercial ad films and studio product videos trusted by
            Adil Qadri, Sleepy Owl, Patel Jewellers &amp; Aligarh leaders.
          </p>
        </li>
        <li className="clubs__tile m-surface-3">
          <span className="clubs__mono" aria-hidden="true">
            U<span className="clubs__seal">kwento</span>
          </span>
          <h3 className="m-text-4">
            UGC <b>Network</b>
          </h3>
          <p className="clubs__when m-text-3">500+ Creators · 4.8% Eng.</p>
          <p className="clubs__text">
            1,000+ creator-led videos delivered by vetted regional and campus
            talent — real people earning trust and driving action.
          </p>
        </li>
        <li className="clubs__tile m-surface-4">
          <span className="clubs__mono" aria-hidden="true">
            G<span className="clubs__seal">kwento</span>
          </span>
          <h3 className="m-text-4">
            Aligarh <b>Growth</b>
          </h3>
          <p className="clubs__when m-text-3">#1 Local SEO · Meta &amp; Google Ads</p>
          <p className="clubs__text">
            Rank #1 in Aligarh Google Maps across Civil Lines, Ramghat Road &amp;
            Tala Nagri, backed by geo-targeted ROI ad funnels.
          </p>
        </li>
      </ul>
    </section>
  );
}
