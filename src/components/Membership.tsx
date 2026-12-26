"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Membership() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const cards = Array.from(section.querySelectorAll<HTMLElement>(".membership__card"));
    const title = section.querySelector<HTMLElement>(".membership__title");
    const cardsList = section.querySelector<HTMLElement>(".membership__cards");

    const mm = gsap.matchMedia();
    mm.add(
      {
        desk: "(min-width: 900px)",
        phone: "(max-width: 899px)",
        motion: "(prefers-reduced-motion: no-preference)",
      },
      (context) => {
        if (!context.conditions?.motion) return;

        if (title) {
          gsap
            .timeline({
              scrollTrigger: {
                id: "membership:entry",
                trigger: section,
                start: "top bottom",
                end: "top 25%",
                scrub: true,
                invalidateOnRefresh: true,
              },
            })
            .fromTo(
              title,
              {
                x: () =>
                  -window.innerWidth *
                  (window.innerWidth < 600 ? 0.18 : 0.25),
              },
              { x: 0, ease: "none", duration: 1 },
              0
            );
        }

        if (cardsList && cards.length > 0) {
          const timeline = gsap.timeline({
            scrollTrigger: {
              id: "membership:cards",
              trigger: cardsList,
              start: "top 80%",
              once: true,
            },
          });
          cards.forEach((card, i) => {
            const flip = card.querySelector<HTMLElement>(".membership__flip");
            if (flip) {
              timeline.from(
                flip,
                { rotationY: 180, duration: 1.2, ease: "power2.inOut" },
                i * 0.22
              );
            }
          });
        }
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="membership"
      data-8b-section="membership"
      ref={sectionRef}
      style={{ backgroundColor: "var(--color-1)", position: "relative" }}
    >
      <div className="membership__head">
        <h2
          className="membership__title m-text-2"
          style={{ ["--len" as string]: 16 }}
        >
          Agency <b>retainers</b>
        </h2>
        <p className="m-text-6">
          Transparent monthly partnerships built for Aligarh local leaders &amp;
          fast-scaling Indian D2C brands. Zero lock-in contracts.
        </p>
      </div>

      <ul
        className="membership__cards"
        data-8b-items=":scope > .membership__card"
        data-8b-fixed="3"
      >
        <li className="membership__card">
          <div className="membership__flip">
            <div className="membership__back m-surface-2" aria-hidden="true">
              <span className="membership__mono">
                k<b>w</b>
              </span>
              <span className="m-text-3">Starter</span>
            </div>
            <article className="membership__front m-surface">
              <h3 className="m-text-4">
                Local <b>Starter</b>
              </h3>
              <p className="membership__price">
                <data value="15000">₹15k</data>
                <span className="m-text-3">per month</span>
              </p>
              <p>For Aligarh cafes, clinics &amp; retail.</p>
              <ul className="membership__perks">
                <li>Aligarh Local SEO &amp; Google Maps Pack</li>
                <li>8 High-Retention Reels Shot On-Site</li>
                <li>Instagram Grid &amp; Story Management</li>
                <li>Monthly Performance Audit Call</li>
              </ul>
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Book Starter</span>
              </a>
            </article>
          </div>
        </li>

        <li className="membership__card">
          <div className="membership__flip">
            <div className="membership__back m-surface-3" aria-hidden="true">
              <span className="membership__mono">
                k<b>w</b>
              </span>
              <span className="m-text-3">Growth</span>
            </div>
            <article className="membership__front m-surface">
              <h3 className="m-text-4">
                Growth <b>Partner</b>
              </h3>
              <p className="membership__price">
                <data value="35000">₹35k</data>
                <span className="m-text-3">per month</span>
              </p>
              <p>Our most-chosen Aligarh &amp; NCR plan.</p>
              <ul className="membership__perks">
                <li>15 Fast-Paced Reels + UGC Ad Hooks</li>
                <li>Full Meta &amp; Google Lead Ads Mgmt</li>
                <li>Multi-Area Aligarh SEO Dominance</li>
                <li>Dedicated Producer in Civil Lines</li>
              </ul>
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Start Growth</span>
              </a>
            </article>
          </div>
        </li>

        <li className="membership__card">
          <div className="membership__flip">
            <div className="membership__back m-surface-4" aria-hidden="true">
              <span className="membership__mono">
                k<b>w</b>
              </span>
              <span className="m-text-3">Scale</span>
            </div>
            <article className="membership__front m-surface">
              <h3 className="m-text-4">
                Full <b>Campaign</b>
              </h3>
              <p className="membership__price">
                <data value="65000">₹65k</data>
                <span className="m-text-3">per month</span>
              </p>
              <p>Commercial films + national scale.</p>
              <ul className="membership__perks">
                <li>Monthly 4K Commercial / Product Ad Film</li>
                <li>25 Reels &amp; Creator UGC Assets</li>
                <li>Pan-India D2C &amp; Export SEO Funnel</li>
                <li>Priority Studio &amp; Creative Director</li>
              </ul>
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Partner with us</span>
              </a>
            </article>
          </div>
        </li>
      </ul>
    </section>
  );
}
