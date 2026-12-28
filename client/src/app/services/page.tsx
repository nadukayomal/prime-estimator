import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { COMPANY, SERVICES } from "@/data/site";
import { ArrowRightIcon, CheckIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Products & Services",
  description:
    "House Cost Estimation, BOQ & Quantity Take-off, QS Services, and Local & International Construction Projects by Prime Estimator.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-white blueprint-grid border-b border-[#E3E2E4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
          <div className="max-w-3xl space-y-5 animate-fade-up">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[#E7B650]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#082537]/70">
                Products &amp; Services
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#082537] leading-tight">
              Comprehensive Cost Estimation &amp; Quantity Surveying
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#082537]/75">
              From single-family homes to large commercial developments in Sri
              Lanka and worldwide, every estimate is prepared with precision,
              transparency, and care.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <section className="bg-white divide-y divide-[#E3E2E4]">
        {SERVICES.map((service, index) => {
          const isEven = index % 2 === 1;
          return (
            <div
              key={service.id}
              id={service.id}
              className="py-16 lg:py-24 scroll-mt-24"
            >
              <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                  <div
                    className={`lg:col-span-6 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative border border-[#E3E2E4] bg-[#F2F2F2] overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full aspect-[4/3] object-cover"
                      />
                      <div className="absolute top-4 left-4 bg-[#082537] text-[#FBF4D4] px-3 py-1.5 text-xs font-semibold tracking-[0.18em]">
                        SERVICE 0{index + 1}
                      </div>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 space-y-6 ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="space-y-3">
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7B650]">
                        {service.shortDescription}
                      </span>
                      <h2 className="font-serif text-3xl sm:text-4xl text-[#082537]">
                        {service.title}
                      </h2>
                    </div>

                    <p className="text-base leading-relaxed text-[#082537]/80">
                      {service.fullDescription}
                    </p>

                    <div className="space-y-3 pt-2">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#082537]">
                        Key Deliverables
                      </h3>
                      <ul className="space-y-2.5">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm text-[#082537]/80"
                          >
                            <span className="mt-0.5 w-5 h-5 rounded-full bg-[#FBF4D4] text-[#082537] flex items-center justify-center shrink-0 border border-[#E7B650]/50">
                              <CheckIcon className="w-3 h-3" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 bg-[#F2F2F2] border border-[#E3E2E4] text-xs sm:text-sm text-[#082537]/80">
                      <span className="font-semibold text-[#082537]">
                        Ideal for:{" "}
                      </span>
                      {service.idealFor}
                    </div>

                    <div className="pt-2">
                      <Link
                        href={`/contact?service=${service.id}`}
                        className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#082537] text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#0d3650] transition-colors"
                      >
                        Request {service.title}
                        <ArrowRightIcon className="w-4 h-4 text-[#E7B650]" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#FBF4D4]/60 border-t border-[#E3E2E4] py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#082537]/70">
            {COMPANY.slogan}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#082537]">
            Ready to Price Your Project?
          </h2>
          <p className="text-base text-[#082537]/80 max-w-xl mx-auto">
            Send us your house plan or project drawings and receive a clear,
            transparent quotation for our estimating services.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-7 py-4 bg-[#082537] text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#0d3650] transition-colors"
            >
              Send Your Plan Now
              <ArrowRightIcon className="w-4 h-4 text-[#E7B650]" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
