"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { weeklyProgramme } from "@/data/portfolioData";

export default function WeekProgramme() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const days = Array.from(section.querySelectorAll(".week__day")) as HTMLElement[];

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
        const parts = days.map((day) => ({
          frame: day.querySelector(".week__frame") as HTMLElement,
          swatch: day.querySelector(".week__swatch") as HTMLElement,
          img: day.querySelector(".week__frame img") as HTMLElement,
          text: day.querySelectorAll(".week__title, .week__note"),
        }));

        let sinks: number[] = [];
        const measure = () => {
          sinks = parts.map(
            (part) =>
              part.frame.offsetHeight -
              part.frame.offsetWidth * (desk ? 0.85 : 0.95)
          );
        };
        measure();

        const step = (
          timeline: gsap.core.Timeline,
          part: (typeof parts)[0],
          at: number
        ) =>
          timeline
            .fromTo(
              part.frame,
              { y: () => sinks[parts.indexOf(part)] },
              { y: 0, duration: 1, ease: "power2.inOut" },
              at
            )
            .fromTo(
              part.swatch,
              { y: 0, yPercent: 0 },
              { y: 0, yPercent: 101, duration: 0.8, ease: "power2.inOut" },
              at + 0.6
            )
            .fromTo(
              part.img,
              { scale: 1.35 },
              { scale: 1, duration: 1.1, ease: "power2.out" },
              at + 0.55
            )
            .fromTo(
              part.text,
              { y: 18, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.5,
                stagger: 0.1,
                ease: "power2.out",
              },
              at + 0.9
            );

        if (desk) {
          const timeline = gsap.timeline({
            scrollTrigger: {
              id: "week",
              trigger: section,
              start: "top top",
              end: () => "+=" + window.innerHeight * 1.6,
              pin: true,
              pinSpacing: true,
              scrub: 0.5,
              invalidateOnRefresh: true,
              onRefreshInit: measure,
            },
          });
          parts.forEach((part, i) => step(timeline, part, i * 0.3));
        } else {
          parts.forEach((part, i) =>
            step(
              gsap.timeline({
                scrollTrigger: {
                  id: `week:day-${i + 1}`,
                  trigger: days[i],
                  start: "top 95%",
                  end: "top 50%",
                  scrub: 0.5,
                  invalidateOnRefresh: true,
                  onRefreshInit: i ? undefined : measure,
                },
              }),
              part,
              0
            )
          );
        }
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="week"
      data-8b-section="week"
      ref={sectionRef}
      style={{ backgroundColor: "var(--color-1)", position: "relative" }}
    >
      <div className="week__head">
        <h2 className="m-text-2">
          Services, <b>we offer</b>
        </h2>
        <p className="m-text-6">
          Seven growth capabilities from our Civil Lines, Aligarh studio —
          combining Kwento-grade Reels &amp; Ad Films with Local SEO and paid ads.
        </p>
      </div>
      <ol className="week__days" data-8b-items=":scope > .week__day" data-8b-fixed="7">
        {weeklyProgramme.map((item) => {
          const words = item.title.split(" ");
          const lastWord = words.pop() || "";
          const firstWords = words.join(" ");
          return (
            <li key={item.dayShort} className="week__day">
              <div className="week__clip">
                <div className="week__frame m-arch">
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={600}
                    height={900}
                    loading="lazy"
                  />
                  <span className="week__swatch" aria-hidden="true"></span>
                </div>
              </div>
              <h3 className="week__title m-text-4">
                {firstWords} <b>{lastWord}</b>
              </h3>
              <p className="week__meta m-text-3">
                {item.dayShort} · {item.time}
              </p>
              <p className="week__note">{item.description}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
