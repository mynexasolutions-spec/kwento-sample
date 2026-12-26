"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <p className="footer__mark" aria-hidden="true">
        <span style={{ ["--len" as string]: 6 }}>
          kwe<b>nto</b>
        </span>
      </p>

      <div className="footer__cols">
        <div>
          <h2 className="m-text-3">Aligarh HQ</h2>
          <p>
            2nd Floor, Marris Road
            <br />
            Civil Lines, Aligarh, UP 202001
          </p>
        </div>
        <div>
          <h2 className="m-text-3">Aligarh Areas</h2>
          <ul>
            <li>Civil Lines &amp; Marris Road</li>
            <li>Ramghat Road &amp; Quarsi</li>
            <li>Centre Point &amp; Dodhpur</li>
            <li>Tala Nagri Industrial Area</li>
          </ul>
        </div>
        <div>
          <h2 className="m-text-3">New Business</h2>
          <ul>
            <li>
              <a
                data-8b-placeholder="email"
                className="m-link"
                href="mailto:hello@kwentoaligarh.in"
              >
                hello@kwentoaligarh.in
              </a>
            </li>
            <li>
              <a
                data-8b-placeholder="phone"
                className="m-link"
                href="tel:+918003640364"
              >
                +91 800 364 0364
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="m-text-3">Capabilities</h2>
          <ul>
            <li>Fast-Paced Reels (25M+ Views)</li>
            <li>Commercial Ad Films</li>
            <li>500+ Creator UGC Content</li>
            <li>Aligarh Local SEO &amp; Meta Ads</li>
          </ul>
        </div>
      </div>

      <div className="footer__base">
        <p className="footer__copy">
          © 2026 Kwento Aligarh · Digital Marketing &amp; Video Production House in
          Aligarh, Uttar Pradesh.
        </p>
        <ul className="footer__legal">
          <li>
            <Link className="m-link" href="/blogs">
              Blogs Type
            </Link>
          </li>
          <li>
            <Link className="m-link" href="/videos">
              Videos
            </Link>
          </li>
          <li>
            <a className="m-link" href="/#faq">
              FAQ
            </a>
          </li>
          <li>
            <a className="m-link" href="/#contact">
              Aligarh Studio
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
