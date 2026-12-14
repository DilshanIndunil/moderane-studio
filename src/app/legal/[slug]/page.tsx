import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LEGAL_PAGES, getLegalBySlug } from "@/data/legals";
import { EyebrowPill, NewsletterSection } from "@/components/UI";

export function generateStaticParams() {
  return LEGAL_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getLegalBySlug(slug);
  if (!page) return { title: "Legal" };
  return {
    title: page.title,
    description: page.intro,
  };
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getLegalBySlug(slug);
  if (!page) notFound();

  return (
    <>
      <section className="w-full bg-[#f3f1ec] pt-[48px] md:pt-[64px] lg:pt-[80px] pb-[88px] lg:pb-[120px]">
        <div className="mod-container">
          <div className="max-w-[780px] flex flex-col gap-10">
            {/* REF Node 1: Policy Header (y:40, 0s) */}
            <div
              data-mount-reveal="y40"
              className="flex flex-col items-start gap-5 pb-8 border-b border-[#d9d5cd]"
            >
              <EyebrowPill label="LEGAL" variant="dark" />
              <h1 className="mod-display mod-h1-page text-[#1c1c1a]">
                {page.title}
              </h1>
              <p className="text-[13px] text-[#6e6b65]">
                Last Updated:{" "}
                <span className="text-[#1c1c1a] font-medium">
                  {page.lastUpdated}
                </span>
              </p>
              <p className="text-[16px] leading-[1.7] text-[#6e6b65] pt-1">
                {page.intro}
              </p>
            </div>

            {/* REF Node 2: Article Body (y:30, 0s) */}
            <div data-reveal="y30" className="flex flex-col gap-9">
              {page.sections.map((sec) => (
                <div key={sec.heading} className="flex flex-col gap-3">
                  <h2 className="mod-display text-[22px] md:text-[26px] leading-[1.2] tracking-[-0.02em] text-[#1c1c1a]">
                    {sec.heading}
                  </h2>
                  <p className="text-[15px] leading-[1.75] text-[#6e6b65]">
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>

            {/* REF Policy Switcher Chips with hover */}
            <div className="pt-8 border-t border-[#d9d5cd] flex flex-wrap gap-2.5">
              {LEGAL_PAGES.map((item) => (
                <Link
                  key={item.slug}
                  href={`/legal/${item.slug}`}
                  className={`mod-policy-chip ${
                    item.slug === page.slug ? "mod-policy-chip-active" : ""
                  }`}
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
