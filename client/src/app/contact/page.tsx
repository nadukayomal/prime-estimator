import type { Metadata } from "next";
import React from "react";
import { COMPANY } from "@/data/site";
import { EmailLogoIcon, WhatsAppLogoIcon } from "@/components/Icons";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Send your house plan to Prime Estimator via Email or WhatsApp for accurate cost estimates, BOQs, and Quantity Surveying services.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;

  return (
    <>
      {/* Header */}
      <section className="bg-white blueprint-grid border-b border-[#E3E2E4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
          <div className="max-w-3xl space-y-5 animate-fade-up">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[#E7B650]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#082537]/70">
                Contact Us
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#082537] leading-tight">
              Send Us Your House Plan
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#082537]/75">
              Reach out by Email, WhatsApp, or the inquiry form below. Whether
              you&apos;re in Sri Lanka or abroad, we&apos;ll respond promptly
              with a clear scope and timeline.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="bg-[#F2F2F2]/60 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Direct Contact Channels */}
            <div className="lg:col-span-5 space-y-6">
              {/* Light Card with Dark/Black Logo Icons */}
              <div className="bg-white border border-[#E3E2E4] p-8 space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7B650]">
                    Direct Channels
                  </span>
                  <h2 className="font-serif text-2xl text-[#082537]">
                    Speak With Our Team
                  </h2>
                </div>

                <div className="space-y-5">
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="flex items-center gap-4 p-4 border border-[#E3E2E4] hover:border-[#082537] transition-colors group"
                  >
                    <div className="w-11 h-11 rounded-full bg-[#FBF4D4] flex items-center justify-center shrink-0">
                      <EmailLogoIcon variant="dark" className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#082537]/60">
                        Email
                      </p>
                      <p className="text-sm sm:text-base font-medium text-[#082537] group-hover:underline break-all">
                        {COMPANY.email}
                      </p>
                    </div>
                  </a>

                  <a
                    href={COMPANY.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 border border-[#E3E2E4] hover:border-[#082537] transition-colors group"
                  >
                    <div className="w-11 h-11 rounded-full bg-[#FBF4D4] flex items-center justify-center shrink-0">
                      <WhatsAppLogoIcon variant="dark" className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#082537]/60">
                        WhatsApp
                      </p>
                      <p className="text-sm sm:text-base font-medium text-[#082537] group-hover:underline">
                        {COMPANY.whatsappDisplay}
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Soft Cream / Dark Accent Guidance Card */}
              <div className="bg-[#082537] text-white p-8 space-y-4 blueprint-grid-dark">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7B650]">
                  What to Include
                </p>
                <h3 className="font-serif text-xl text-white">
                  Preparing Your Drawings
                </h3>
                <ul className="space-y-2 text-sm text-white/80">
                  <li>&bull; Architectural floor plans (PDF, DWG, or clear images)</li>
                  <li>&bull; Structural drawings or elevations (if available)</li>
                  <li>&bull; Project location &amp; preferred finishing standard</li>
                </ul>
                <p className="pt-2 font-serif italic text-[#FBF4D4] text-sm">
                  &ldquo;{COMPANY.slogan}&rdquo;
                </p>
              </div>
            </div>

            {/* Right Column: Interactive Form */}
            <div className="lg:col-span-7">
              <ContactForm defaultService={service} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
