"use client";

import React, { useState, useEffect, useRef } from "react";
import { useCart } from "@/context/CartContext";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface PackageData {
  id: string;
  title: string;
  boldWord: string;
  specs: string;
  description: string;
  price: number;
  bgVar: string;
  image: string;
  alt: string;
}

const agencyPackages: PackageData[] = [
  {
    id: "reels-sprint",
    title: "Fast-paced",
    boldWord: "Reels Sprint",
    specs: "10 Vertical Reels · Script + Shoot + Edit",
    description:
      "Built for Aligarh cafes, showrooms & D2C labels. Includes hooks, studio shoot in Civil Lines, colour grading, and 88%-retention cuts.",
    price: 18000,
    bgVar: "var(--color-6)",
    image: "https://assets.mixkit.co/videos/46353/46353-thumb-720-2.jpg",
    alt: "Crew filming high-energy vertical Reels campaign in studio",
  },
  {
    id: "ad-film",
    title: "Commercial",
    boldWord: "Ad Film",
    specs: "4K Hero Film · Storyboard · Sound Design",
    description:
      "Flagship brand film crafted to anchor product launches, clinics, colleges, or Tala Nagri export houses across Meta, YouTube & cinema.",
    price: 45000,
    bgVar: "var(--color-4)",
    image: "https://assets.mixkit.co/videos/4421/4421-thumb-720-0.jpg",
    alt: "Commercial director reviewing cinema monitor during brand film production",
  },
  {
    id: "aligarh-seo",
    title: "Aligarh",
    boldWord: "Local SEO Boost",
    specs: "Google Maps #1 Pack · Schema · On-Page",
    description:
      "Dominate high-intent 'near me' searches across Civil Lines, Ramghat Road, Centre Point & Dodhpur with technical SEO and weekly GBP velocity.",
    price: 12000,
    bgVar: "var(--color-7)",
    image: "https://assets.mixkit.co/videos/47213/47213-thumb-720-2.jpg",
    alt: "SEO specialists auditing Google Maps rankings and search analytics",
  },
  {
    id: "ugc-ads",
    title: "UGC +",
    boldWord: "Performance Pack",
    specs: "8 Creator Videos · Meta & Google Ad Funnel",
    description:
      "Relatable creator testimonials from our 500+ UGC network paired with geo-fenced Meta & Instagram lead campaigns that convert.",
    price: 28000,
    bgVar: "var(--color-2)",
    image: "https://assets.mixkit.co/videos/4915/4915-thumb-720-0.jpg",
    alt: "Creator recording high-converting UGC product videos for paid ads",
  },
];

export default function Shop() {
  const [addedId, setAddedId] = useState<string | null>(null);
  const { addToCart } = useCart();
  const sectionRef = useRef<HTMLElement>(null);

  const handleAdd = (pkg: PackageData) => {
    addToCart({
      id: pkg.id,
      title: `${pkg.title} ${pkg.boldWord}`,
      price: pkg.price,
      priceFormatted: `₹${pkg.price.toLocaleString("en-IN")}`,
      tagline: pkg.specs,
      details: pkg.description,
      category: "Agency Sprint",
      image: pkg.image,
      bg: pkg.bgVar,
      alt: pkg.alt,
    });
    setAddedId(pkg.id);
    setTimeout(() => setAddedId(null), 1800);
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const shots = Array.from(
          section.querySelectorAll<HTMLElement>(".edit__shot")
        );
        const list = section.querySelector<HTMLElement>(".edit__list");
        if (shots.length === 0 || !list) return;

        section.setAttribute("data-staged", "");

        const timeline = gsap.timeline({
          scrollTrigger: {
            id: "edit",
            trigger: list,
            start: "top 30%",
            end: "bottom 70%",
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        });

        shots.slice(1).forEach((shot, i) => {
          const at = i * 1.5 + 0.4;
          const slide = shot.querySelector<HTMLElement>(".edit__slide");
          const hold = shot.querySelector<HTMLElement>(".edit__hold");
          const arch = shot.querySelector<HTMLElement>(".edit__arch");

          if (slide && hold && arch) {
            timeline
              .fromTo(
                slide,
                { y: 0, yPercent: 100 },
                { y: 0, yPercent: 0, duration: 1, ease: "power2.inOut" },
                at
              )
              .fromTo(
                hold,
                { y: 0, yPercent: -100 },
                { y: 0, yPercent: 0, duration: 1, ease: "power2.inOut" },
                at
              )
              .fromTo(
                arch,
                { scale: 1.12 },
                { scale: 1, duration: 1.3, ease: "power2.out" },
                at + 0.2
              );
          }
        });

        timeline.to({}, { duration: 0.4 });

        return () => {
          section.removeAttribute("data-staged");
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="edit"
      data-8b-section="edit"
      ref={sectionRef}
      style={{ backgroundColor: "var(--color-1)", position: "relative" }}
    >
      <div id="shop" style={{ position: "absolute", top: "-80px" }} />

      <div className="edit__head">
        <h2 className="m-text-2">
          Studio <b>packages</b>
        </h2>
        <p className="m-text-6">
          Transparent campaign &amp; production sprints from our Aligarh studio —
          add deliverables to build your project brief.
        </p>
      </div>

      <div className="edit__body">
        <div
          className="edit__stage"
          data-8b-items=":scope > .edit__shot"
          data-8b-fixed="4"
        >
          {agencyPackages.map((p, idx) => (
            <figure
              key={p.id}
              className="edit__shot"
              style={{
                zIndex: idx + 1,
              }}
            >
              <div
                className="edit__slide"
                style={{ backgroundColor: p.bgVar }}
              >
                <div className="edit__hold">
                  <div className="edit__arch m-arch">
                    <img
                      src={p.image}
                      alt={p.alt}
                      width={600}
                      height={800}
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </figure>
          ))}
        </div>

        <div className="edit__list" data-8b-items=":scope > .edit__item">
          {agencyPackages.map((p) => (
            <article key={p.id} className="edit__item">
              <h3 className="m-text-4">
                {p.title} <b>{p.boldWord}</b>
              </h3>
              <p className="m-text-3">{p.specs}</p>
              <p>{p.description}</p>
              <p className="edit__price">
                <data value={p.price}>₹{p.price.toLocaleString("en-IN")}</data>
              </p>
              <button
                className="m-btn"
                type="button"
                onClick={() => handleAdd(p)}
              >
                <span className="m-btn__label">
                  {addedId === p.id ? "Added to brief ✓" : "Add to brief"}
                </span>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
