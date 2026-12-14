import type { Metadata } from "next";
import React from "react";
import { BRAND } from "@/data/site";
import { EyebrowPill, ModButton, NewsletterSection } from "@/components/UI";
import { ContactFormClient } from "@/components/ContactFormClient";

export const metadata: Metadata = {
  title: "Contact MODÉRANE",
  description:
    "Whether you have a question about an order, need help finding the right piece, or simply want to say hello, we’re here for you.",
};

export default function ContactPage() {
  return (
    <>
      {/* 1. Contact Hero + 4 Info Cards */}
      <section className="w-full bg-[#f3f1ec] pt-[48px] md:pt-[64px] lg:pt-[80px] pb-[72px] lg:pb-[104px]">
        <div className="mod-container flex flex-col gap-14 lg:gap-16">
          {/* REF Node 1: Contact Hero (y:50, 0s) */}
          <div
            data-mount-reveal="y50"
            className="flex flex-col items-start gap-6 max-w-[760px]"
          >
            <EyebrowPill label="WE’D LOVE TO HEAR FROM YOU" variant="dark" />
            <h1 className="mod-display mod-h1-page text-[#1c1c1a]">
              Let’s Start a Conversation.
            </h1>
            <p className="text-[16px] leading-[1.65] text-[#6e6b65] max-w-[540px]">
              Whether you have a question about an order, need help finding the
              right piece, or simply want to say hello, we’re here for you.
            </p>
          </div>

          {/* REF Nodes 2-5: Contact Cards (y:30, 0s/0.08s/0.16s/0.24s) with border hover #d9d5cd -> #1c1c1a */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div data-reveal="y30">
              <div className="mod-contact-card p-7 flex flex-col justify-between gap-8 min-h-[180px] h-full">
                <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#6e6b65]">
                  CUSTOMER SUPPORT
                </p>
                <div className="flex flex-col gap-1.5 text-[15px] text-[#1c1c1a]">
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="font-medium hover:opacity-70 transition-opacity"
                  >
                    {BRAND.email}
                  </a>
                  <a
                    href={BRAND.phoneHref}
                    className="text-[#6e6b65] hover:text-[#1c1c1a] transition-colors tnum"
                  >
                    {BRAND.phone}
                  </a>
                </div>
              </div>
            </div>

            <div
              data-reveal="y30"
              style={{ "--reveal-delay": "0.08s" } as React.CSSProperties}
            >
              <div className="mod-contact-card p-7 flex flex-col justify-between gap-8 min-h-[180px] h-full">
                <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#6e6b65]">
                  BUSINESS INQUIRIES
                </p>
                <div className="flex flex-col gap-1.5 text-[15px] text-[#1c1c1a]">
                  <a
                    href={`mailto:${BRAND.partnershipsEmail}`}
                    className="font-medium hover:opacity-70 transition-opacity"
                  >
                    {BRAND.partnershipsEmail}
                  </a>
                  <p className="text-[14px] text-[#6e6b65]">
                    Collaborations, wholesale, and press.
                  </p>
                </div>
              </div>
            </div>

            <div
              data-reveal="y30"
              style={{ "--reveal-delay": "0.16s" } as React.CSSProperties}
            >
              <div className="mod-contact-card p-7 flex flex-col justify-between gap-8 min-h-[180px] h-full">
                <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#6e6b65]">
                  OFFICE ADDRESS
                </p>
                <div className="flex flex-col gap-1 text-[15px] text-[#1c1c1a]">
                  <p className="font-medium">{BRAND.addressLine1}</p>
                  <p className="text-[14px] text-[#6e6b65]">
                    {BRAND.addressLine2}
                  </p>
                </div>
              </div>
            </div>

            <div
              data-reveal="y30"
              style={{ "--reveal-delay": "0.24s" } as React.CSSProperties}
            >
              <div className="mod-contact-card p-7 flex flex-col justify-between gap-8 min-h-[180px] h-full">
                <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#6e6b65]">
                  SUPPORT HOURS
                </p>
                <div className="flex flex-col gap-1 text-[15px] text-[#1c1c1a]">
                  <p className="font-medium">{BRAND.supportDays}</p>
                  <p className="text-[14px] text-[#6e6b65] tnum">
                    {BRAND.supportHours}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Contact Form Band */}
      <section className="w-full bg-white mod-section border-y border-[#d9d5cd]">
        <div className="mod-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div
              className="lg:col-span-4 flex flex-col items-start gap-5"
              data-reveal="y40"
            >
              <EyebrowPill label="CONTACT FORM" variant="dark" />
              <h2 className="mod-display mod-h2 text-[#1c1c1a]">
                Send Us a Message.
              </h2>
              <p className="text-[15px] leading-[1.65] text-[#6e6b65]">
                Fill out the form below and our team will get back to you.
              </p>
            </div>

            <div
              className="lg:col-span-8"
              data-reveal="y40"
              style={{ "--reveal-delay": "0.12s" } as React.CSSProperties}
            >
              <ContactFormClient />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Quick FAQ Banner */}
      <section className="w-full bg-[#f3f1ec] mod-section">
        <div className="mod-container">
          <div
            data-reveal="y40"
            className="flex flex-col lg:flex-row lg:items-center justify-between gap-8"
          >
            <div className="flex flex-col gap-4 max-w-[540px]">
              <h2 className="mod-display mod-h2 text-[#1c1c1a]">
                Looking for a Quick Answer?
              </h2>
              <p className="text-[15px] leading-[1.6] text-[#6e6b65]">
                Visit our FAQ page for helpful information about orders,
                shipping, and returns.
              </p>
            </div>
            <div className="shrink-0">
              <ModButton label="Explore FAQs" href="/faq" variant="outline" />
            </div>
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
