"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Moodboard() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid) return;

    const tiles = Array.from(grid.querySelectorAll<HTMLElement>(".board__tile"));
    if (tiles.length === 0) return;

    const tilt = [-8, 6, -5, 7, -6, 5, -7, 8, -9, 4, -6, 5];
    let offsets: [number, number][] = [];

    const measure = () => {
      const w = grid.clientWidth / 2;
      const h = grid.clientHeight / 2;
      offsets = tiles.map((tile) => [
        w - (tile.offsetLeft + tile.offsetWidth / 2),
        h - (tile.offsetTop + tile.offsetHeight / 2),
      ]);
    };

    measure();

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          id: "board",
          trigger: section,
          start: "top top",
          end: () => "+=" + window.innerHeight * 1.7,
          pin: true,
          pinSpacing: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onRefreshInit: measure,
        },
      });

      tiles
        .slice()
        .reverse()
        .forEach((tile, i) => {
          const k = tiles.indexOf(tile);
          timeline.fromTo(
            tile,
            {
              x: () => offsets[k]?.[0] ?? 0,
              y: () => offsets[k]?.[1] ?? 0,
              rotation: tilt[k % tilt.length],
              scale: 0.52,
            },
            {
              x: 0,
              y: 0,
              rotation: 0,
              scale: 1,
              duration: 1,
              ease: "power3.inOut",
            },
            i * 0.3
          );
        });
    }, sectionRef);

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
    <section
      id="board"
      data-8b-section="board"
      ref={sectionRef}
      style={{ backgroundColor: "var(--color-1)", position: "relative" }}
    >
      <div className="board__head">
        <h2 className="m-text-2">
          Campaigns that <b>grab all eyes</b>
        </h2>
        <p className="board__lede">
          300+ projects &amp; 200+ happy clients — frames from Aligarh shoots,
          D2C launches, and growth war rooms.
        </p>
      </div>
      <ul
        ref={gridRef}
        className="board__grid"
        data-8b-items=":scope > .board__tile"
        data-8b-fixed="12"
      >
        <li
          className="board__tile board__tile--car"
          style={{ "--board-tilt": "-9deg" } as React.CSSProperties}
        >
          <img
            src="https://assets.mixkit.co/videos/2374/2374-thumb-720-0.jpg"
            alt="Cinema camera lens prepared on set for a commercial ad shoot"
            width={1280}
            height={720}
            loading="lazy"
          />
        </li>
        <li
          className="board__tile board__tile--poster m-surface"
          style={{ "--board-tilt": "7deg" } as React.CSSProperties}
        >
          <p className="board__poster">
            <span>25M+</span> <span>Views</span>
          </p>
        </li>
        <li
          className="board__tile board__tile--legs"
          style={{ "--board-tilt": "-4deg" } as React.CSSProperties}
        >
          <img
            src="https://assets.mixkit.co/videos/4550/4550-thumb-720-0.jpg"
            alt="Video crew capturing motion product photography under studio lights"
            width={1280}
            height={720}
            loading="lazy"
          />
        </li>
        <li
          className="board__tile board__tile--lockup m-surface-2"
          style={{ "--board-tilt": "11deg" } as React.CSSProperties}
        >
          <p className="board__lockup">
            <span>Aligarh</span>{" "}
            <span className="board__script m-text-5">#1 SEO</span>{" "}
            <span>Studio</span>
          </p>
        </li>
        <li
          className="board__tile board__tile--drink"
          style={{ "--board-tilt": "-13deg" } as React.CSSProperties}
        >
          <img
            src="https://assets.mixkit.co/videos/48529/48529-thumb-720-2.jpg"
            alt="High-speed macro tabletop product video setup"
            width={1280}
            height={720}
            loading="lazy"
          />
        </li>
        <li
          className="board__tile board__tile--lips"
          style={{ "--board-tilt": "5deg" } as React.CSSProperties}
        >
          <img
            src="https://assets.mixkit.co/videos/4915/4915-thumb-720-0.jpg"
            alt="Creator filming authentic vertical UGC brand video"
            width={1280}
            height={720}
            loading="lazy"
          />
        </li>
        <li
          className="board__tile board__tile--gingham"
          style={{ "--board-tilt": "9deg" } as React.CSSProperties}
        >
          <span className="m-badge">88% Retention</span>
        </li>
        <li
          className="board__tile board__tile--chair"
          style={{ "--board-tilt": "-6deg" } as React.CSSProperties}
        >
          <img
            src="https://assets.mixkit.co/videos/2963/2963-thumb-720-0.jpg"
            alt="Multi-camera founder podcast & interview studio setup"
            width={1280}
            height={720}
            loading="lazy"
          />
        </li>
        <li
          className="board__tile board__tile--ooo m-surface-4"
          style={{ "--board-tilt": "3deg" } as React.CSSProperties}
        >
          <p className="board__ooo">
            <span className="board__ooo-big">
              300+ <b>projects</b>
            </span>
            <span className="m-text-3">Delhi · Mumbai · Aligarh</span>
          </p>
        </li>
        <li
          className="board__tile board__tile--stripes"
          style={{ "--board-tilt": "-11deg" } as React.CSSProperties}
        >
          <p className="board__quote">
            grab all <b>eyes</b>
          </p>
        </li>
        <li
          className="board__tile board__tile--gift"
          style={{ "--board-tilt": "8deg" } as React.CSSProperties}
        >
          <img
            src="https://assets.mixkit.co/videos/41180/41180-thumb-720-0.jpg"
            alt="Social media strategist filming brand launch Reels"
            width={1280}
            height={720}
            loading="lazy"
          />
        </li>
        <li
          className="board__tile board__tile--roses"
          style={{ "--board-tilt": "-3deg" } as React.CSSProperties}
        >
          <img
            src="https://assets.mixkit.co/videos/3247/3247-thumb-720-0.jpg"
            alt="Marketing analytics & brand campaign pitch deck review"
            width={1280}
            height={720}
            loading="lazy"
          />
        </li>
      </ul>
    </section>
  );
}
