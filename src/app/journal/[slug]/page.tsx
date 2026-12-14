import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import {
  JOURNAL_ARTICLES,
  getArticleBySlug,
  getRelatedArticles,
} from "@/data/journal";
import { EyebrowPill, ModButton, NewsletterSection } from "@/components/UI";

export function generateStaticParams() {
  return JOURNAL_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = getRelatedArticles(article.slug);

  return (
    <>
      <article className="w-full bg-[#f3f1ec] pt-[40px] md:pt-[56px] pb-[88px] lg:pb-[120px]">
        <div className="mod-container">
          {/* REF Node 1: Header Block (y:40, 0s) */}
          <div
            data-mount-reveal="y40"
            className="max-w-[820px] mx-auto flex flex-col items-start gap-6"
          >
            <Link
              href="/journal"
              className="inline-flex items-center gap-2 text-[13px] font-medium text-[#6e6b65] hover:text-[#1c1c1a] transition-colors no-underline"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.6} />
              <span>Back to Journal</span>
            </Link>

            <EyebrowPill label={article.category} variant="dark" />

            <h1 className="mod-display text-[38px] sm:text-[52px] lg:text-[64px] leading-[1.04] tracking-[-0.035em] text-[#1c1c1a]">
              {article.title}
            </h1>

            <p className="text-[18px] leading-[1.55] text-[#6e6b65]">
              {article.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2 pb-4 border-b border-[#d9d5cd] w-full text-[13px] text-[#6e6b65]">
              <span className="font-medium text-[#1c1c1a]">
                {article.author}
              </span>
              <span>·</span>
              <span>{article.date}</span>
              <span>·</span>
              <span>{article.readTime}</span>
            </div>
          </div>

          {/* REF Node 2: Cover Image (fade, delay:0.1s) */}
          <div
            data-mount-reveal="fade"
            style={{ "--reveal-delay": "0.1s" } as React.CSSProperties}
            className="max-w-[1040px] mx-auto mt-10 mb-12 lg:mb-16"
          >
            <div className="w-full h-[340px] sm:h-[460px] lg:h-[580px] rounded-[6px] overflow-hidden bg-[#e8e5df]">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover"
                fetchPriority="high"
              />
            </div>
          </div>

          {/* Body Content */}
          <div className="max-w-[720px] mx-auto flex flex-col gap-10">
            <p className="text-[18px] leading-[1.7] text-[#1c1c1a] font-normal">
              {article.lead}
            </p>

            {article.sections.map((sec, idx) => (
              <div key={idx} className="flex flex-col gap-3" data-reveal="y30">
                {sec.heading && (
                  <h2 className="mod-display text-[26px] md:text-[30px] leading-[1.2] tracking-[-0.02em] text-[#1c1c1a]">
                    {sec.heading}
                  </h2>
                )}
                <p className="text-[16px] leading-[1.75] text-[#6e6b65]">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>

          {/* REF Node 4: Shop The Edit CTA Card (y:30, 0s) */}
          <div
            data-reveal="y30"
            className="max-w-[1040px] mx-auto mt-16 lg:mt-24 rounded-[6px] bg-[#1c1c1a] text-white p-8 md:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
          >
            <div className="flex flex-col items-start gap-4 max-w-[540px]">
              <EyebrowPill label="SHOP THE EDIT" variant="light" />
              <h2 className="mod-display text-[32px] md:text-[42px] leading-[1.08] tracking-[-0.03em] text-white">
                Explore the MODÉRANE Collection.
              </h2>
              <p className="text-[15px] leading-[1.6] text-white/[0.68]">
                Considered essentials for every day, chosen to work together and
                made to last.
              </p>
            </div>
            <div className="shrink-0">
              <ModButton
                label="Explore the Collection"
                href="/women"
                variant="light"
              />
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="w-full bg-[#f3f1ec] mod-section-bottom">
        <div className="mod-container flex flex-col gap-10">
          <div
            data-reveal="y40"
            className="flex items-center justify-between pb-5 border-b border-[#d9d5cd]"
          >
            <h2 className="mod-display mod-h3 text-[#1c1c1a]">
              Related Articles
            </h2>
            <Link
              href="/journal"
              className="text-[14px] text-[#1c1c1a] underline underline-offset-4 hover:opacity-70 transition-opacity"
            >
              View All Stories
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <div key={item.slug} data-reveal="y30">
                <Link
                  href={`/journal/${item.slug}`}
                  className="mod-journal-card flex flex-col gap-4 no-underline group"
                >
                  <div className="w-full aspect-[4/3] rounded-[6px] overflow-hidden bg-[#e8e5df]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="mod-journal-img"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.16em] uppercase text-[#6e6b65]">
                      <span>{item.category}</span>
                      <span>·</span>
                      <span>{item.readTime}</span>
                    </div>
                    <h3 className="mod-display text-[22px] leading-[1.2] tracking-[-0.02em] text-[#1c1c1a] group-hover:opacity-75 transition-opacity">
                      {item.title}
                    </h3>
                    <p className="text-[14px] leading-[1.6] text-[#6e6b65]">
                      {item.excerpt}
                    </p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
