"use client";

import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const door = section.querySelector<HTMLElement>(".contact__door");
    if (!door) return;

    const leafL = door.querySelector<HTMLElement>(".contact__leaf--l");
    const leafR = door.querySelector<HTMLElement>(".contact__leaf--r");
    const img = door.querySelector<HTMLImageElement>("img");

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          id: "contact",
          trigger: door,
          start: "top 80%",
          end: "center 45%",
          scrub: 0.5,
        },
      });

      if (leafL && leafR && img) {
        tl.fromTo(
          leafL,
          { x: 0, xPercent: 0 },
          { x: 0, xPercent: -101, ease: "power2.inOut" },
          0
        )
          .fromTo(
            leafR,
            { x: 0, xPercent: 0 },
            { x: 0, xPercent: 101, ease: "power2.inOut" },
            0
          )
          .fromTo(img, { scale: 1.22 }, { scale: 1, ease: "power2.out" }, 0);
      }
    });

    return () => mm.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section
      id="contact"
      data-8b-section="contact"
      ref={sectionRef}
      style={{ backgroundColor: "var(--color-1)", position: "relative" }}
    >
      <div className="contact__layout">
        <div className="contact__door m-arch">
          <img
            src="https://assets.mixkit.co/videos/41180/41180-thumb-720-0.jpg"
            alt="Kwento Aligarh marketing and film studio in Civil Lines"
            width={1280}
            height={720}
            loading="lazy"
          />
          <span className="contact__leaf contact__leaf--l" aria-hidden="true" />
          <span className="contact__leaf contact__leaf--r" aria-hidden="true" />
        </div>

        <div className="contact__info">
          <h2 className="m-text-2">
            Start a <b>project</b>
          </h2>
          <div className="contact__details">
            <div>
              <h3 className="m-text-3">Aligarh Studio</h3>
              <address>
                2nd Floor, Marris Road
                <br />
                Civil Lines, Aligarh, UP 202001
              </address>
            </div>
            <div>
              <h3 className="m-text-3">Hubs Served</h3>
              <p>Aligarh · Delhi · Mumbai · Bengaluru</p>
            </div>
            <div>
              <h3 className="m-text-3">New Business</h3>
              <p>
                <a
                  data-8b-placeholder="email"
                  className="m-link"
                  href="mailto:hello@kwentoaligarh.in"
                >
                  hello@kwentoaligarh.in
                </a>
              </p>
            </div>
            <div>
              <h3 className="m-text-3">Call Us</h3>
              <p>
                <a
                  data-8b-placeholder="phone"
                  className="m-link"
                  href="tel:+918003640364"
                >
                  +91 800 364 0364
                </a>
              </p>
            </div>
          </div>

          <form className="contact__form" onSubmit={handleSubmit}>
            <label className="m-field">
              <span className="m-field__label">Your name &amp; brand</span>
              <input
                className="m-input"
                type="text"
                name="name"
                required
                autoComplete="name"
              />
            </label>
            <label className="m-field">
              <span className="m-field__label">Email or phone number</span>
              <input
                className="m-input"
                type="text"
                name="contact"
                required
                autoComplete="email"
              />
            </label>
            <label className="m-field">
              <span className="m-field__label">
                Goal (Reels / Ad Film / Aligarh SEO / Meta Ads)
              </span>
              <textarea className="m-textarea" name="message" rows={3} />
            </label>
            <button className="m-btn" type="submit">
              <span className="m-btn__label">
                {submitted ? "Brief received ✓" : "Book Free Strategy Call"}
              </span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
