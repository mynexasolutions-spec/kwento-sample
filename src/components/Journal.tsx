"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { blogPosts } from "@/data/portfolioData";

export default function Journal() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const poster = section.querySelector<HTMLElement>(".journal__poster");
    const words = Array.from(section.querySelectorAll<HTMLElement>(".journal__word"));
    if (!poster || words.length < 2) return;

    const mm = gsap.matchMedia();
    mm.add(
      {
        desk: "(min-width: 900px)",
        phone: "(max-width: 899px)",
        motion: "(prefers-reduced-motion: no-preference)",
      },
      (context) => {
        if (!context.conditions?.motion) return;
        const desk = context.conditions.desk;
        const axis = desk ? "y" : "x";
        const room = (word: HTMLElement) =>
          Math.max(
            0,
            ((desk ? poster.clientHeight : poster.clientWidth) -
              (desk ? word.offsetHeight : word.offsetWidth)) /
              2 -
              18
          );
        const timeline = gsap.timeline({
          scrollTrigger: {
            id: "journal",
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        });
        timeline
          .fromTo(
            words[0],
            { [axis]: () => room(words[0]) },
            { [axis]: 0, ease: "power1.out", duration: 1 },
            0
          )
          .fromTo(
            words[1],
            { [axis]: () => -room(words[1]) },
            { [axis]: 0, ease: "power1.out", duration: 1 },
            0
          )
          .to(
            words[0],
            { [axis]: () => -room(words[0]), ease: "power1.in", duration: 1 },
            1.5
          )
          .to(
            words[1],
            { [axis]: () => room(words[1]), ease: "power1.in", duration: 1 },
            1.5
          );
      }
    );

    return () => mm.revert();
  }, []);

  const topDispatches = blogPosts.slice(0, 3);

  return (
    <section
      id="journal"
      data-8b-section="journal"
      ref={sectionRef}
      style={{ backgroundColor: "var(--color-1)", position: "relative" }}
    >
      <div className="journal__head">
        <h2 className="m-text-2">
          Dispatches from <b>Aligarh HQ</b>
        </h2>
        <Link className="m-link" href="/blogs">
          All blog types
        </Link>
      </div>
      <div className="journal__layout">
        <div className="journal__poster m-surface" aria-hidden="true">
          <p className="journal__type">
            <span className="journal__word">Growth</span>
            <span className="journal__word">Notes</span>
          </p>
        </div>
        <ol className="journal__list" data-8b-items=":scope > .journal__entry">
          {topDispatches.map((post) => (
            <li key={post.id} className="journal__entry">
              <div className="journal__thumb">
                <img
                  src={post.image}
                  alt={post.alt}
                  width={640}
                  height={480}
                  loading="lazy"
                />
              </div>
              <div className="journal__text">
                <span className="m-badge">{post.blogType}</span>
                <h3 className="m-text-4">
                  {post.title} <b>{post.boldWord}</b>
                </h3>
                <p className="m-text-3">
                  {post.author} · {post.readTime}
                </p>
                <p>{post.excerpt}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
