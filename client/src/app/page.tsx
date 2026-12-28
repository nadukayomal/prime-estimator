import React from "react";
import Link from "next/link";
import { COMPANY, SERVICES } from "@/data/site";
import { PrimeLogoFull } from "@/components/PrimeLogo";
import { PrimeFloorplan } from "@/components/PrimeFloorplan";
import { ArrowRightIcon, EmailLogoIcon, WhatsAppLogoIcon } from "@/components/Icons";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-white blueprint-grid border-b border-[#E3E2E4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-8 animate-fade-up">
              <div className="inline-block">
                <PrimeLogoFull variant="dark" animated />
              </div>

              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <span className="h-[1px] w-10 bg-[#E7B650]" />
                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#082537]/70">
                    Construction Cost Consultancy
                  </span>
                </div>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] leading-[1.12] font-medium text-[#082537]">
                  Build with confidence and{" "}
                  <span className="italic text-[#082537] underline decoration-[#E7B650] decoration-2 underline-offset-8">
                    cost clarity
                  </span>
                  .
                </h1>
                <p className="text-base sm:text-lg leading-relaxed text-[#082537]/75 max-w-xl">
                  We turn house plans into detailed cost estimates, Bills of
                  Quantities, and quantity take-offs—so you know what your
                  project will cost before the first brick is laid.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 px-7 py-4 bg-[#082537] text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#0d3650] transition-all duration-300"
                >
                  Send Your House Plan
                  <ArrowRightIcon className="w-4 h-4 text-[#E7B650]" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-7 py-4 bg-white text-[#082537] border border-[#E3E2E4] hover:border-[#082537] text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-300"
                >
                  Explore Services
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 animate-fade-up animate-delay-200">
              <div className="relative p-3 sm:p-4 bg-white border border-[#E3E2E4] shadow-[0_24px_60px_-24px_rgba(8,37,55,0.14)]">
                <div className="flex items-center justify-between px-2 pb-3 mb-3 border-b border-[#E3E2E4]/70 text-[11px] uppercase tracking-[0.18em] text-[#082537]/60">
                  <span>Architectural Take-Off Preview</span>
                  <span className="text-[#E7B650] font-semibold">Scale 1:100</span>
                </div>
                <PrimeFloorplan />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Editorial Band */}
      <section className="bg-[#FBF4D4]/55 border-b border-[#E3E2E4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
            <div className="bg-white p-8 sm:p-10 border border-[#E3E2E4] space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7B650]">
                  Our Vision
                </span>
                <span className="font-serif text-2xl text-[#082537]/25">01</span>
              </div>
              <h2 className="font-serif text-2xl text-[#082537]">
                A Trusted Partner in Sri Lanka &amp; Abroad
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#082537]/80">
                {COMPANY.vision}
              </p>
            </div>

            <div className="bg-white p-8 sm:p-10 border border-[#E3E2E4] space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7B650]">
                  Our Mission
                </span>
                <span className="font-serif text-2xl text-[#082537]/25">02</span>
              </div>
              <h2 className="font-serif text-2xl text-[#082537]">
                Accurate, Timely &amp; Transparent Figures
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#082537]/80">
                {COMPANY.mission}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Showcase */}
      <section className="bg-white py-20 lg:py-24 border-b border-[#E3E2E4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#E3E2E4]">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E7B650]">
                Products &amp; Services
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#082537]">
                Precision Quantity Surveying for Every Scale
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#082537] hover:text-[#c99832] transition-colors"
            >
              View All Services
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pt-12">
            {SERVICES.map((service, index) => (
              <Link
                key={service.id}
                href={`/services#${service.id}`}
                className="group flex flex-col bg-white border border-[#E3E2E4] hover:border-[#082537] transition-all duration-300"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F2F2F2]">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 bg-[#082537]/90 text-[#FBF4D4] text-[11px] font-semibold tracking-[0.15em] px-2.5 py-1">
                    0{index + 1}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl text-[#082537] group-hover:text-[#0d3650]">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#082537]/75 leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#E3E2E4]/70 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#082537]">
                    Learn More
                    <ArrowRightIcon className="w-3.5 h-3.5 text-[#E7B650] transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-[#F2F2F2] py-20 lg:py-24 border-b border-[#E3E2E4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl space-y-3 mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E7B650]">
              How It Works
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#082537]">
              From Architectural Drawing to Cost Clarity
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Send Your House Plan",
                desc: "Share your architectural drawings, sketches, or tender documents via email or WhatsApp.",
              },
              {
                step: "02",
                title: "Detailed Take-Off & Pricing",
                desc: "Our quantity surveyors measure every element accurately and apply current local or international market rates.",
              },
              {
                step: "03",
                title: "Build Smarter Together",
                desc: "Receive a clear, structured cost estimate or BOQ on time so you can control costs and reduce waste.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white p-8 border border-[#E3E2E4] space-y-4"
              >
                <span className="inline-block font-serif text-3xl text-[#E7B650]">
                  {item.step}
                </span>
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

      {/* Call to Action */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <div className="bg-[#082537] text-white p-10 sm:p-14 border border-[#E7B650]/40 blueprint-grid-dark text-center space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E7B650]">
              {COMPANY.slogan}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-white max-w-2xl mx-auto leading-snug">
              Send us your house plan and let&apos;s build smarter together.
            </h2>
            <p className="text-sm sm:text-base text-white/75 max-w-xl mx-auto">
              Whether you&apos;re planning your first home or pricing a larger
              build, we give your project accurate figures, on-time delivery, and
              friendly, professional service.
            </p>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-4 bg-[#E7B650] text-[#082537] hover:bg-[#FBF4D4] text-xs font-bold uppercase tracking-[0.16em] transition-colors"
              >
                Request an Estimate
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
              <a
                href={`mailto:${COMPANY.email}`}
                className="inline-flex items-center gap-2.5 px-6 py-4 border border-white/25 hover:border-[#E7B650] text-white text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                <EmailLogoIcon variant="light" className="w-4 h-4" />
                Email Us
              </a>
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-4 border border-white/25 hover:border-[#E7B650] text-white text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                <WhatsAppLogoIcon variant="light" className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
