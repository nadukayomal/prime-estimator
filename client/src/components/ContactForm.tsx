"use client";

import React, { useState } from "react";
import { COMPANY, SERVICES } from "@/data/site";
import { CheckIcon, ArrowRightIcon } from "./Icons";

export function ContactForm({ defaultService = "" }: { defaultService?: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [service, setService] = useState(defaultService || SERVICES[0].id);
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-[#FBF4D4]/60 border border-[#E7B650] p-8 sm:p-10 space-y-5">
        <div className="w-11 h-11 rounded-full bg-[#082537] text-[#E7B650] flex items-center justify-center">
          <CheckIcon className="w-5 h-5" />
        </div>
        <h3 className="font-serif text-2xl text-[#082537]">
          Thank You, {name || "Client"}.
        </h3>
        <p className="text-sm sm:text-base text-[#082537]/80 leading-relaxed">
          Your project inquiry has been prepared. For immediate plan submission
          (PDF, CAD, or floorplan images), please also send your drawings
          directly via Email or WhatsApp so our Quantity Surveyors can begin
          reviewing them right away.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(
              `Estimate Request - ${name}`
            )}&body=${encodeURIComponent(
              `Name: ${name}\nEmail: ${email}\nPhone/WhatsApp: ${phone}\nLocation: ${location}\nService: ${service}\n\nProject Details:\n${message}`
            )}`}
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#082537] text-white text-xs font-semibold uppercase tracking-[0.14em]"
          >
            Open in Email Client
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="px-5 py-3 border border-[#082537] text-[#082537] text-xs font-semibold uppercase tracking-[0.14em]"
          >
            Send Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-[#E3E2E4] p-8 sm:p-10 space-y-6"
    >
      <div className="space-y-1.5 pb-4 border-b border-[#E3E2E4]">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7B650]">
          Project Inquiry
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl text-[#082537]">
          Request a Cost Estimate
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#082537]"
          >
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-4 py-3 text-sm bg-[#F2F2F2]/50 border border-[#E3E2E4] focus:border-[#082537] focus:bg-white focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#082537]"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-4 py-3 text-sm bg-[#F2F2F2]/50 border border-[#E3E2E4] focus:border-[#082537] focus:bg-white focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label
            htmlFor="contact-phone"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#082537]"
          >
            WhatsApp / Phone
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+94 77 000 0000"
            className="w-full px-4 py-3 text-sm bg-[#F2F2F2]/50 border border-[#E3E2E4] focus:border-[#082537] focus:bg-white focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-location"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#082537]"
          >
            Project Location
          </label>
          <input
            id="contact-location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g., Colombo / Overseas"
            className="w-full px-4 py-3 text-sm bg-[#F2F2F2]/50 border border-[#E3E2E4] focus:border-[#082537] focus:bg-white focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-service"
          className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#082537]"
        >
          Service Required *
        </label>
        <select
          id="contact-service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="w-full px-4 py-3 text-sm bg-[#F2F2F2]/50 border border-[#E3E2E4] focus:border-[#082537] focus:bg-white focus:outline-none transition-colors"
        >
          {SERVICES.map((item) => (
            <option key={item.id} value={item.id}>
              {item.title} — {item.shortDescription}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#082537]"
        >
          Project Details &amp; Floor Area *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your project (e.g., number of floors, approximate sq. ft., whether architectural drawings are ready)..."
          className="w-full px-4 py-3 text-sm bg-[#F2F2F2]/50 border border-[#E3E2E4] focus:border-[#082537] focus:bg-white focus:outline-none transition-colors resize-y"
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#082537] text-white hover:bg-[#0d3650] text-xs font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer"
      >
        Submit Inquiry
        <ArrowRightIcon className="w-4 h-4 text-[#E7B650]" />
      </button>
    </form>
  );
}
