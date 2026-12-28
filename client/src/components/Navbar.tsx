"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { COMPANY, NAV_LINKS } from "@/data/site";
import { PrimeLogoMark } from "./PrimeLogo";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E3E2E4]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E7B650] rounded-sm"
          aria-label={`${COMPANY.name} Home`}
        >
          <PrimeLogoMark className="w-9 h-9 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="font-[family-name:var(--font-montserrat)] font-extrabold text-lg tracking-tight text-[#082537]">
              PRIME <span className="text-[#E7B650]">ESTIMATOR</span>
            </span>
            <span className="text-[9px] tracking-[0.2em] uppercase text-[#082537]/60 font-medium mt-0.5">
              Quantity Surveying
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-2 text-sm tracking-wide transition-colors duration-200 ${
                  isActive
                    ? "text-[#082537] font-semibold"
                    : "text-[#082537]/70 hover:text-[#082537]"
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] bg-[#E7B650] transition-all duration-300 ${
                    isActive ? "w-full" : "w-0"
                  }`}
                />
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="ml-2 inline-flex items-center px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#082537] text-white hover:bg-[#0d3650] border border-[#082537] transition-all duration-300"
          >
            Send Your Plan
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 text-[#082537] hover:bg-[#F2F2F2] rounded-sm transition-colors"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? (
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-white border-t border-[#E3E2E4] px-6 py-6 flex flex-col gap-4"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`py-2 text-base border-b border-[#E3E2E4]/60 transition-colors ${
                  isActive
                    ? "text-[#082537] font-semibold"
                    : "text-[#082537]/75 hover:text-[#082537]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-2 inline-flex justify-center items-center px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] bg-[#082537] text-white"
          >
            Send Your Plan
          </Link>
        </nav>
      )}
    </header>
  );
}
