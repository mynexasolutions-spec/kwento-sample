"use client";

import React from "react";

export default function Faq() {
  return (
    <section
      id="faq"
      data-8b-section="faq"
      style={{ backgroundColor: "var(--color-1)", position: "relative" }}
    >
      <div className="faq__layout">
        <div className="faq__intro">
          <h2 className="m-text-2">
            Good <b>questions</b>
          </h2>
          <p>
            Planning a campaign in Aligarh or Delhi NCR? Write directly to our
            Civil Lines producer desk.
          </p>
          <a
            data-8b-placeholder="email"
            className="m-link"
            href="mailto:hello@kwentoaligarh.in"
          >
            hello@kwentoaligarh.in
          </a>
        </div>
        <div className="faq__list" data-8b-items=":scope > .faq__item">
          <details className="faq__item" open>
            <summary className="faq__q">
              <span className="m-text-4">
                Do you shoot on-location across Aligarh?
              </span>
              <span className="faq__icon" aria-hidden="true">
                <span className="faq__fill"></span>
              </span>
            </summary>
            <p className="faq__a">
              Yes. Our cinema crew &amp; Reels directors shoot on-site across
              Civil Lines, Ramghat Road, Centre Point, AMU surroundings, and
              Tala Nagri industrial units—plus our indoor studio on Marris Road.
            </p>
          </details>
          <details className="faq__item">
            <summary className="faq__q">
              <span className="m-text-4">
                How do you rank Aligarh businesses #1 on Google?
              </span>
              <span className="faq__icon" aria-hidden="true">
                <span className="faq__fill"></span>
              </span>
            </summary>
            <p className="faq__a">
              We engineer LocalBusiness schema, optimize your Google Business
              Profile for high-intent Aligarh keywords, build hyper-local pages,
              and accelerate genuine customer reviews—usually showing Map Pack
              gains within 4 to 8 weeks.
            </p>
          </details>
          <details className="faq__item">
            <summary className="faq__q">
              <span className="m-text-4">
                What brands have inspired your video workflow?
              </span>
              <span className="faq__icon" aria-hidden="true">
                <span className="faq__fill"></span>
              </span>
            </summary>
            <p className="faq__a">
              Inspired by Kwento&apos;s multi-city playbook (300+ projects across
              Delhi, Mumbai &amp; Bengaluru for names like Sleepy Owl, Adil
              Qadri, Be Brawn &amp; Patel Jewellers), we bring national D2C
              production standards directly to Aligarh brands.
            </p>
          </details>
          <details className="faq__item">
            <summary className="faq__q">
              <span className="m-text-4">
                Can we start with a one-time Reels sprint or SEO audit?
              </span>
              <span className="faq__icon" aria-hidden="true">
                <span className="faq__fill"></span>
              </span>
            </summary>
            <p className="faq__a">
              Absolutely. Most Aligarh clinics, jewellery showrooms, and lock
              exporters start with a one-time ₹12k Local SEO Boost or ₹18k Reels
              Sprint before upgrading to a monthly Growth Partner retainer.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
