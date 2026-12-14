import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { JOURNAL_ARTICLES } from "@/data/journal";
import { EyebrowPill, ModButton, NewsletterSection } from "@/components/UI";

export const metadata: Metadata = {
  title: "Journal — Stories Beyond the Wardrobe",
  description:
    "A space for thoughtful style, everyday inspiration, and fresh perspectives on modern living.",
};

export default function JournalPage() {
  const featured = JOURNAL_ARTICLES[0];
  const latest = JOURNAL_ARTICLES.slice(1);

  return (
    <>
      {/* 1. Journal Hero */}
      <section className="w-full bg-[#f3f1ec] pt-[48px] md:pt-[64px] lg:pt-[80px] pb-[64px] lg:pb-[88px]">
        <div className="mod-container flex flex-col gap-12 lg:gap-16">
          {/* REF Node 1: Journal Hero (y:50, 0s) */}
          <div
            data-mount-reveal="y50"
            className="flex flex-col items-start gap-6 max-w-[760px]"
          >
            <EyebrowPill label="THE MODÉRANE JOURNAL" variant="dark" />
            <h1 className="mod-display mod-h1-page text-[#1c1c1a]">
              Stories Beyond the Wardrobe.
            </h1>
            <p className="text-[16px] leading-[1.65] text-[#6e6b65] max-w-[480px]">
              A space for thoughtful style, everyday inspiration, and fresh
              perspectives on modern living.
            </p>
          </div>

          {/* REF Node 2: Featured Editorial Story Split (y:40, 0s) */}
          {featured && (
            <div
              data-reveal="y40"
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white rounded-[6px] border border-[#d9d5cd] overflow-hidden"
            >
              <Link
                href={`/journal/${featured.slug}`}
                className="lg:col-span-6 h-[340px] sm:h-[440px] lg:h-[540px] overflow-hidden bg-[#e8e5df] mod-journal-card block"
              >
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="mod-journal-img"
                  fetchPriority="high"
                />
              </Link>

              <div className="lg:col-span-6 p-7 md:p-10 lg:p-12 flex flex-col items-start gap-5">
                <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.16em] uppercase text-[#6e6b65]">
                  <span>{featured.category}</span>
                  <span>·</span>
                  <span>{featured.readTime}</span>
                </div>
                <Link
                  href={`/journal/${featured.slug}`}
                  className="no-underline group"
                >
                  <h2 className="mod-display text-[32px] md:text-[42px] leading-[1.08] tracking-[-0.03em] text-[#1c1c1a] group-hover:opacity-75 transition-opacity">
                    {featured.title}
                  </h2>
                </Link>
                <p className="text-[15px] leading-[1.65] text-[#6e6b65] max-w-[460px]">
                  {featured.excerpt}
                </p>
                <div className="pt-2">
                  <ModButton
                    label="Read Article"
                    href={`/journal/${featured.slug}`}
                    variant="dark"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 2. Latest Stories Grid */}
      <section className="w-full bg-[#f3f1ec] mod-section-bottom">
        <div className="mod-container flex flex-col gap-10">
          <div
            data-reveal="y40"
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#d9d5cd]"
          >
            <h2 className="mod-display mod-h3 text-[#1c1c1a]">
              Latest Stories
            </h2>
            <p className="text-[14px] text-[#6e6b65]">
              Style guides, fashion notes, and slow-living ideas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
            {latest.map((article) => (
              <article key={article.slug} data-reveal="y30">
                <Link
                  href={`/journal/${article.slug}`}
                  className="mod-journal-card flex flex-col gap-5 no-underline group"
                >
                  <div className="w-full aspect-[4/3] rounded-[6px] overflow-hidden bg-[#e8e5df]">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="mod-journal-img"
                    />
                  </div>
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-2.5 text-[11px] font-medium tracking-[0.16em] uppercase text-[#6e6b65]">
                      <span>{article.category}</span>
                      <span>·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="mod-display text-[24px] leading-[1.2] tracking-[-0.02em] text-[#1c1c1a] group-hover:opacity-75 transition-opacity">
                      {article.title}
                    </h3>
                    <p className="text-[14px] leading-[1.6] text-[#6e6b65]">
                      {article.excerpt}
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Journal-specific Newsletter Override (matches script_main.mjs verbatim!) */}
      <NewsletterSection
        title="Inspiration, Delivered."
        subtitle="Get the latest stories and style inspiration from MODÉRANE."
      />
    </>
  );
}
