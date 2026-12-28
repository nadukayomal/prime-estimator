import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ABOUT_PARAGRAPHS, COMPANY } from "@/data/site";
import { PrimeFloorplan } from "@/components/PrimeFloorplan";
import { ArrowRightIcon, CheckIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Prime Estimator—our vision, mission, and commitment to accurate cost estimates, Bills of Quantities, and Quantity Surveying services.",
};

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-white blueprint-grid border-b border-[#E3E2E4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
          <div className="max-w-3xl space-y-5 animate-fade-up">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[#E7B650]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#082537]/70">
                About Prime Estimator
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#082537] leading-tight">
              Clarity Before the First Brick Is Laid.
            </h1>
            <p className="font-serif italic text-xl text-[#082537]/80">
              &ldquo;{COMPANY.slogan}&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* Main Story + Floorplan */}
      <section className="bg-white py-20 lg:py-24 border-b border-[#E3E2E4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              {ABOUT_PARAGRAPHS.map((paragraph, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? "font-serif text-2xl sm:text-3xl text-[#082537] leading-snug"
                      : "text-base leading-relaxed text-[#082537]/80"
                  }
                >
                  {paragraph}
                </p>
              ))}

              <div className="p-6 bg-[#FBF4D4]/70 border-l-2 border-[#E7B650] space-y-1">
                <p className="font-serif text-lg text-[#082537]">
                  {COMPANY.slogan}
                </p>
                <p className="text-sm text-[#082537]/80">
                  Send us your house plan and let&apos;s build smarter together.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 px-7 py-4 bg-[#082537] text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#0d3650] transition-colors"
                >
                  Get in Touch
                  <ArrowRightIcon className="w-4 h-4 text-[#E7B650]" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="p-4 bg-[#F2F2F2] border border-[#E3E2E4]">
                <PrimeFloorplan />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-[#FBF4D4]/50 py-20 lg:py-24 border-b border-[#E3E2E4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-10 border border-[#E3E2E4] space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7B650]">
              Vision
            </span>
            <h2 className="font-serif text-2xl text-[#082537]">
              Trusted Estimating &amp; QS Partner
            </h2>
            <p className="text-base leading-relaxed text-[#082537]/80">
              {COMPANY.vision}
            </p>
          </div>
          <div className="bg-white p-10 border border-[#E3E2E4] space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7B650]">
              Mission
            </span>
            <h2 className="font-serif text-2xl text-[#082537]">
              Plan Smarter, Control Costs &amp; Reduce Waste
            </h2>
            <p className="text-base leading-relaxed text-[#082537]/80">
              {COMPANY.mission}
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Prime Estimator */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl space-y-3 mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E7B650]">
              Our Standards
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#082537]">
              What Every Client Can Expect
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Accurate Figures",
                desc: "Line-by-line quantity take-offs checked against your architectural and structural drawings.",
              },
              {
                title: "On-Time Delivery",
                desc: "Predictable turnaround schedules so your tendering and construction timelines stay on track.",
              },
              {
                title: "Transparent Breakdowns",
                desc: "Clear visibility into materials, labour, and stage costs—with zero hidden assumptions.",
              },
              {
                title: "Friendly Service",
                desc: "Approachable, responsive Quantity Surveyors ready to explain every figure in plain language.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-7 border border-[#E3E2E4] bg-[#F2F2F2]/40 space-y-3"
              >
                <div className="w-8 h-8 rounded-full bg-[#082537] text-[#E7B650] flex items-center justify-center">
                  <CheckIcon className="w-4 h-4" />
                </div>
                <h3 className="font-serif text-xl text-[#082537]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#082537]/75">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
