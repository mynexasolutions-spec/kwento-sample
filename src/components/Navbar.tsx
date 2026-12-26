"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, Menu, X } from "lucide-react";

interface NavLinkItem {
  label: string;
  href: string;
  isPage?: boolean;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalCount, setIsOpen } = useCart();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks: NavLinkItem[] = [
    { label: "Services", href: "/#week" },
    { label: "Pillars", href: "/#clubs" },
    { label: "Work", href: "/#board" },
    { label: "Packages", href: "/#shop" },
    { label: "Journal", href: "/#journal" },
    { label: "Retainers", href: "/#membership" },
    { label: "FAQ", href: "/#faq" },
    { label: "Contact", href: "/#contact" },
    { label: "Blogs Type", href: "/blogs", isPage: true },
    { label: "Videos", href: "/videos", isPage: true },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-cream/90 backdrop-blur-md py-3 shadow-sm border-b border-oxblood/10"
            : "bg-transparent py-5"
        }`}
      >
        <div
          className="w-full flex items-center justify-between gap-4"
          style={{
            paddingLeft: "var(--space-1)",
            paddingRight: "var(--space-1)",
          }}
        >
          {/* Agency Logo */}
          <Link
            href="/"
            className="flex items-center gap-1.5 text-2xl sm:text-3xl font-serif text-crimson tracking-tight font-medium group shrink-0"
          >
            <span className="font-light">kwe</span>
            <span className="font-bold relative -ml-1.5">
              nt
              <span className="inline-block relative">
                o
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 text-xs text-crimson animate-twinkle">
                  ✦
                </span>
              </span>
            </span>
            <span className="hidden sm:inline-block ml-1.5 text-[10px] font-sans font-semibold uppercase tracking-[0.2em] text-oxblood/65 border border-oxblood/20 rounded-full px-2 py-0.5">
              Aligarh
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-[11px] xl:text-[12px] uppercase tracking-[0.13em] font-medium text-oxblood/80 whitespace-nowrap">
            {navLinks.map((link) => {
              const isActive = link.isPage && pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`transition-colors duration-200 hover:text-crimson ${
                    isActive
                      ? "text-crimson font-semibold underline decoration-crimson/60 underline-offset-4"
                      : ""
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Brief Bag Button */}
            <button
              onClick={() => setIsOpen(true)}
              className="relative p-2.5 rounded-full hover:bg-pink-soft/40 transition-colors text-oxblood"
              aria-label="Open project brief bag"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.8]" />
              {totalCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-crimson text-cream text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-scale">
                  {totalCount}
                </span>
              )}
            </button>

            {/* Primary Agency CTA */}
            <Link
              href="/#contact"
              className="hidden sm:inline-flex btn-pill-primary text-xs py-2 px-5 whitespace-nowrap"
            >
              Start a Project
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 text-oxblood hover:text-crimson transition-colors"
              aria-label="Open mobile menu"
            >
              <Menu className="w-6 h-6 stroke-[1.8]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col bg-cream/98 backdrop-blur-xl animate-fadeIn">
          <div className="p-6 flex items-center justify-between border-b border-oxblood/10">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="font-serif text-2xl text-crimson"
            >
              kwento <span className="text-xs font-sans uppercase tracking-widest text-oxblood/60">Aligarh</span>
            </Link>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-oxblood hover:text-crimson"
              aria-label="Close menu"
            >
              <X className="w-7 h-7 stroke-[1.5]" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-8 py-10 flex flex-col justify-between">
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => {
                const isActive = link.isPage && pathname === link.href;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`font-serif text-3xl transition-colors hover:text-crimson ${
                      isActive ? "text-crimson font-semibold" : "text-oxblood"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            <div className="pt-8 border-t border-oxblood/15 space-y-4">
              <p className="text-xs uppercase tracking-widest text-oxblood/60 font-medium">
                Marris Road, Civil Lines, Aligarh · UP 202001
              </p>
              <Link
                href="/#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full btn-pill-primary text-center justify-center"
              >
                Start a Project
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
