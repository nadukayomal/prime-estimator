import React from "react";
import Link from "next/link";
import { COMPANY, NAV_LINKS, SERVICES } from "@/data/site";
import { PrimeLogoFull } from "./PrimeLogo";
import { EmailLogoIcon, WhatsAppLogoIcon } from "./Icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#082537] text-white border-t border-[#E7B650]/30 blueprint-grid-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-6">
            <PrimeLogoFull variant="light" animated={false} />
            <p className="text-sm leading-relaxed text-white/75 max-w-md">
              {COMPANY.vision}
            </p>
            <p className="font-serif italic text-[#FBF4D4] text-base">
              &ldquo;{COMPANY.slogan}&rdquo;
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E7B650]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/75 hover:text-[#FBF4D4] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E7B650]">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-white/75 hover:text-[#FBF4D4] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column (white logo versions as specified) */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E7B650]">
              Direct Contact
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="inline-flex items-center gap-3 text-white/85 hover:text-[#FBF4D4] transition-colors group"
                >
                  <span className="w-8 h-8 rounded-full border border-white/25 flex items-center justify-center group-hover:border-[#E7B650] transition-colors">
                    <EmailLogoIcon variant="light" className="w-4 h-4" />
                  </span>
                  <span className="break-all">{COMPANY.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-white/85 hover:text-[#FBF4D4] transition-colors group"
                >
                  <span className="w-8 h-8 rounded-full border border-white/25 flex items-center justify-center group-hover:border-[#E7B650] transition-colors">
                    <WhatsAppLogoIcon variant="light" className="w-4 h-4" />
                  </span>
                  <span>{COMPANY.whatsappDisplay}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>&copy; {year} {COMPANY.name}. All rights reserved.</p>
          <p>Serving {COMPANY.location} &mdash; Accurate Figures &bull; On-Time Delivery</p>
        </div>
      </div>
    </footer>
  );
}
