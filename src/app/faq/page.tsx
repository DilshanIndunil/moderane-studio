import type { Metadata } from "next";
import React from "react";
import { BRAND, FAQ_CATEGORIES } from "@/data/site";
import { EyebrowPill, ModButton, NewsletterSection } from "@/components/UI";
import { AccordionItem } from "@/components/AccordionItem";

export const metadata: Metadata = {
  title: "FAQ — Frequently Asked Questions",
  description:
    "Find answers to common questions about shopping, orders, shipping, and returns at MODÉRANE.",
};

export default function FaqPage() {
  return (
    <>
      {/* 1. Header (REF Node 1: y:50, 0s) */}
      <section className="w-full bg-[#f3f1ec] pt-[48px] md:pt-[64px] lg:pt-[80px] pb-[64px] lg:pb-[88px]">
        <div className="mod-container">
          <div
            data-mount-reveal="y50"
            className="flex flex-col items-start gap-6 max-w-[760px]"
          >
            <EyebrowPill label="NEED A LITTLE HELP?" variant="dark" />
            <h1 className="mod-display mod-h1-page text-[#1c1c1a]">
              Frequently Asked Questions.
            </h1>
            <p className="text-[16px] leading-[1.65] text-[#6e6b65] max-w-[520px]">
              Find answers to common questions about shopping, orders, shipping,
              and returns. We’re here to help.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Numbered FAQ Categories (REF Nodes 2-5: y:30, 0s) */}
      <section className="w-full bg-[#f3f1ec] mod-section-bottom">
        <div className="mod-container flex flex-col gap-16 lg:gap-20">
          {FAQ_CATEGORIES.map((category) => (
            <div
              key={category.id}
              id={category.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start scroll-mt-[96px]"
              data-reveal="y30"
            >
              <div className="lg:col-span-4 flex flex-col gap-2">
                <span className="text-[13px] font-medium text-[#6e6b65] tnum">
                  {category.number}
                </span>
                <h2 className="mod-display mod-h3 text-[#1c1c1a]">
                  {category.title}
                </h2>
              </div>

              <div className="lg:col-span-8">
                {category.items.map((item) => (
                  <AccordionItem
                    key={item.question}
                    title={item.question}
                    content={item.answer}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Still Have Questions Dark Banner */}
      <section className="w-full bg-[#f3f1ec] mod-section-bottom">
        <div className="mod-container">
          <div
            data-reveal="y40"
            className="rounded-[6px] bg-[#1c1c1a] text-white p-8 md:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
          >
            <div className="flex flex-col gap-4 max-w-[520px]">
              <h2 className="mod-display mod-h2 text-white">
                Still Have Questions?
              </h2>
              <p className="text-[15px] leading-[1.6] text-white/[0.68]">
                Can’t find what you’re looking for? Our team is happy to help.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 shrink-0">
              <ModButton
                label="Contact Support"
                href="/contact"
                variant="light"
              />
              <a
                href={`mailto:${BRAND.email}`}
                className="text-[14px] text-white/[0.82] underline underline-offset-4 hover:text-white transition-colors"
              >
                {BRAND.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
