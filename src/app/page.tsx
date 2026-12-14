import React from "react";
import Link from "next/link";
import {
  BRAND,
  HOME_BENEFITS,
  HOME_IMAGES,
} from "@/data/site";
import {
  BEST_SELLER_SLUGS,
  CURATED_HOME_SLUGS,
  getProductBySlug,
  type Product,
} from "@/data/products";
import {
  BenefitCard,
  CategoryCard,
  EyebrowPill,
  ModButton,
  NewsletterSection,
  ProductCard,
  Ticker,
} from "@/components/UI";

export default function HomePage() {
  const curatedProducts = CURATED_HOME_SLUGS.map((slug) =>
    getProductBySlug(slug)
  ).filter((p): p is Product => Boolean(p));

  const bestSellers = BEST_SELLER_SLUGS.map((slug) =>
    getProductBySlug(slug)
  ).filter((p): p is Product => Boolean(p));

  return (
    <>
      {/* 1. Editorial Hero */}
      <section className="w-full bg-[#f3f1ec]">
        <div className="mod-container pt-[40px] md:pt-[56px] lg:pt-[64px] pb-[32px] md:pb-[40px] lg:pb-[48px] flex flex-col gap-7 lg:gap-9">
          {/* REF Node 1: Heading (Eyebrow + H1 together: y:50 -> 0, delay:0s, 0.9s) */}
          <div
            data-mount-reveal="y50"
            className="flex flex-col items-start gap-7 lg:gap-9"
          >
            <EyebrowPill label="THE NEW EVERYDAY" variant="dark" />
            <h1 className="mod-display mod-h1-home text-[#1c1c1a] max-w-[1100px]">
              Style That
              <br />
              Feels Like You.
            </h1>
          </div>

          {/* REF Node 2: Split (subcopy + hairline + buttons: y:30 -> 0, delay:0.15s, 0.9s) */}
          <div
            data-mount-reveal="y30"
            style={{ "--reveal-delay": "0.15s" } as React.CSSProperties}
            className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-10 pt-2"
          >
            <p className="text-[15px] leading-[1.6] text-[#6e6b65] max-w-[420px]">
              Discover a considered collection of modern essentials designed to
              bring simplicity, comfort, and confidence to every moment.
            </p>
            <div
              className="hidden lg:block flex-1 h-[1px] bg-[#d9d5cd]"
              aria-hidden="true"
            />
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <ModButton label="Shop Women" href="/women" variant="dark" />
              <ModButton label="Shop Men" href="/men" variant="outline" />
            </div>
          </div>
        </div>

        {/* REF Node 3: Full-Width Editorial Hero Banner (opacity:0 -> 1, y:0, delay:0.2s, 0.9s) */}
        <div
          data-mount-reveal="fade"
          style={{ "--reveal-delay": "0.2s" } as React.CSSProperties}
          className="relative w-full h-[460px] md:h-[600px] lg:h-[720px] overflow-hidden bg-[#e8e5df]"
        >
          <img
            src={HOME_IMAGES.heroBanner}
            alt="MODÉRANE Fall / Winter 2026 editorial campaign"
            className="w-full h-full object-cover object-center"
            fetchPriority="high"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(20, 20, 18, 0) 52%, rgba(20, 20, 18, 0.56) 100%)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 pb-8 md:pb-12">
            <div className="mod-container flex flex-col items-start gap-4">
              <EyebrowPill label="FALL / WINTER 2026" variant="light" />
              <p className="text-[16px] md:text-[18px] leading-[1.5] text-white/95 max-w-[480px] font-normal">
                Quiet, versatile pieces made to move from slow mornings to late
                evenings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Seamless Dark Ticker */}
      <Ticker />

      {/* 3. Curated For Every Day (4-Column Product Row) */}
      <section className="w-full bg-[#f3f1ec] mod-section">
        <div className="mod-container flex flex-col gap-12 lg:gap-14">
          {/* REF Node 4: Entire header Split (y:40 -> 0, delay:0s, 0.9s) */}
          <div
            data-reveal="y40"
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-8"
          >
            <div className="flex flex-col items-start gap-5 max-w-[540px]">
              <EyebrowPill label="CURATED FOR EVERY DAY" variant="dark" />
              <h2 className="mod-display mod-h2 text-[#1c1c1a]">
                The Pieces You’ll Keep Reaching For.
              </h2>
            </div>

            <div className="flex flex-col items-start gap-6 max-w-[420px]">
              <p className="text-[15px] leading-[1.6] text-[#6e6b65]">
                Thoughtfully selected essentials that work effortlessly
                together. Explore versatile pieces made for everyday living.
              </p>
              <ModButton
                label="Explore Collection"
                href="/women"
                variant="outline"
              />
            </div>
          </div>

          {/* REF Nodes 5-8: Product Items (y:30 -> 0, delay:0s, 0.9s) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10">
            {curatedProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Find Your Style — 2-Column Category Cards */}
      <section className="w-full bg-[#f3f1ec] mod-section-bottom">
        <div className="mod-container flex flex-col gap-12 lg:gap-14">
          <div
            className="flex flex-col items-center text-center gap-5 max-w-[780px] mx-auto"
            data-reveal="y40"
          >
            <EyebrowPill label="FIND YOUR STYLE" variant="dark" />
            <h2 className="mod-display mod-h2 text-[#1c1c1a]">
              Made for Every Side of You.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <CategoryCard
              title="Women"
              body="A refined selection of everyday pieces, designed to move with you."
              ctaLabel="Shop Women"
              href="/women"
              image={HOME_IMAGES.categoryWomen}
              delay={0}
            />
            <CategoryCard
              title="Men"
              body="Modern silhouettes and versatile essentials for effortless dressing."
              ctaLabel="Shop Men"
              href="/men"
              image={HOME_IMAGES.categoryMen}
              delay={0.12}
            />
          </div>
        </div>
      </section>

      {/* 5. Dark Best Sellers Band */}
      <section
        id="best-sellers"
        className="w-full bg-[#1c1c1a] text-white mod-section scroll-mt-[72px]"
      >
        <div className="mod-container flex flex-col gap-12 lg:gap-14">
          {/* REF Node 12: Entire header Split (y:40 -> 0, delay:0s, 0.9s) */}
          <div
            data-reveal="y40"
            className="flex flex-col gap-5 pb-10 border-b border-white/[0.14]"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <EyebrowPill label="THE COMMUNITY FAVORITES" variant="light" />
              <p className="text-[14px] text-white/[0.62]">
                Most-loved pieces, chosen by the people who wear them every day.
              </p>
            </div>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-2">
              <div className="flex flex-col gap-4 max-w-[560px]">
                <h2 className="mod-display mod-h2 text-white">
                  Loved for a Reason.
                </h2>
                <p className="text-[15px] leading-[1.6] text-white/[0.62] max-w-[440px]">
                  Meet the pieces our community keeps coming back to. Timeless
                  favorites, made for everyday wear.
                </p>
              </div>
              <div>
                <ModButton
                  label="Shop Best Sellers"
                  href="/women#collection"
                  variant="light"
                />
              </div>
            </div>
          </div>

          {/* REF Nodes 13-16: Dark Product Items (y:30 -> 0, delay:0s, 0.9s) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10">
            {bestSellers.map((product) => (
              <ProductCard key={product.slug} product={product} onDark />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Our Philosophy — Split Editorial Story */}
      <section className="w-full bg-[#f3f1ec] mod-section">
        <div className="mod-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
            <div
              className="lg:col-span-5 flex flex-col items-start gap-6"
              data-reveal="y40"
            >
              <EyebrowPill label="OUR PHILOSOPHY" variant="dark" />
              <h2 className="mod-display mod-h2 text-[#1c1c1a]">
                Less Noise.
                <br />
                More Meaning.
              </h2>
              <p className="text-[15px] leading-[1.65] text-[#6e6b65] max-w-[420px]">
                We believe great style doesn’t need to be complicated. MODÉRANE
                is built on the idea that fewer, better pieces can make getting
                dressed feel more personal, more effortless, and more
                meaningful.
              </p>
              <div className="pt-2">
                <ModButton
                  label="Discover Our Story"
                  href="/about"
                  variant="dark"
                />
              </div>
            </div>

            <div
              className="lg:col-span-7"
              data-reveal="y40"
              style={{ "--reveal-delay": "0.12s" } as React.CSSProperties}
            >
              <div className="relative w-full h-[480px] md:h-[600px] lg:h-[680px] rounded-[6px] overflow-hidden bg-[#e8e5df]">
                <img
                  src={HOME_IMAGES.philosophyMain}
                  alt="MODÉRANE editorial monochrome blazer portrait"
                  className="w-full h-full object-cover"
                />
                {/* Inset Hanger Detail Card */}
                <div className="hidden sm:block absolute top-6 left-6 w-[176px] md:w-[200px] h-[228px] md:h-[260px] rounded-[4px] overflow-hidden border-[4px] border-white shadow-md bg-[#f3f1ec]">
                  <img
                    src={HOME_IMAGES.philosophyInset}
                    alt="Considered minimalist garment on wooden hanger"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div
                  className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(20,20,18,0) 0%, rgba(20,20,18,0.42) 100%)",
                  }}
                />
                <p className="absolute bottom-6 right-7 mod-display text-[19px] md:text-[21px] text-white tracking-[-0.02em]">
                  Fewer, better pieces.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. The MODÉRANE Edit — 3-Column Editorial Journal Bento (Exact 4-Stage 0s/0.1s/0.2s/0.3s Stagger) */}
      <section className="w-full bg-[#f3f1ec] mod-section-bottom">
        <div className="mod-container flex flex-col gap-6">
          <div
            className="flex items-center justify-between pb-4 border-b border-[#d9d5cd]"
            data-reveal="y40"
          >
            <span className="text-[14px] font-medium text-[#1c1c1a]">
              The MODÉRANE Edit
            </span>
            <Link
              href="/journal"
              className="text-[14px] text-[#1c1c1a] underline underline-offset-4 hover:opacity-70 transition-opacity"
            >
              Explore the Journal
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr_1.25fr] gap-5 items-stretch">
            {/* REF Node 20: Left Tall Image (y:40, delay:0s) */}
            <div
              data-reveal="y40"
              className="h-[460px] lg:h-[680px] rounded-[6px] overflow-hidden bg-[#e8e5df]"
            >
              <img
                src={HOME_IMAGES.editLeft}
                alt="Everyday style editorial look"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Center Column: Two INDEPENDENT staggered scroll reveals (0.1s top photo, 0.2s dark card) */}
            <div className="flex flex-col gap-5 lg:h-[680px]">
              {/* REF Node 21: Center Top Image (y:40, delay:0.1s) */}
              <div
                data-reveal="y40"
                style={{ "--reveal-delay": "0.1s" } as React.CSSProperties}
                className="h-[260px] lg:h-[300px] rounded-[6px] overflow-hidden bg-[#e8e5df] shrink-0"
              >
                <img
                  src={HOME_IMAGES.editCenterTop}
                  alt="Outdoor café fashion editorial"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* REF Node 22: Center Dark Editorial Card (y:40, delay:0.2s) */}
              <div
                data-reveal="y40"
                style={{ "--reveal-delay": "0.2s" } as React.CSSProperties}
                className="flex-1 rounded-[6px] bg-[#1c1c1a] text-white p-7 md:p-8 flex flex-col justify-between gap-6"
              >
                <div className="flex flex-col items-start gap-5">
                  <EyebrowPill label="THE MODÉRANE EDIT" variant="light" />
                  <h3 className="mod-display mod-h3 text-white">
                    A Closer Look at Everyday Style.
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-white/[0.62]">
                    From quiet mornings to unexpected moments, explore a
                    collection of inspiration, ideas, and stories behind the way
                    we dress.
                  </p>
                </div>
                <div>
                  <ModButton
                    label="Explore the Journal"
                    href="/journal"
                    variant="light"
                  />
                </div>
              </div>
            </div>

            {/* REF Node 23: Right Tall Image (y:40, delay:0.3s) */}
            <div
              data-reveal="y40"
              style={{ "--reveal-delay": "0.3s" } as React.CSSProperties}
              className="h-[460px] lg:h-[680px] rounded-[6px] overflow-hidden bg-[#e8e5df]"
            >
              <img
                src={HOME_IMAGES.editRight}
                alt="Slow morning coffee and tailored neutrals"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. The MODÉRANE Community (White Band) */}
      <section className="w-full bg-white mod-section">
        <div className="mod-container flex flex-col items-center gap-12">
          <div
            className="flex flex-col items-center text-center gap-4 max-w-[780px]"
            data-reveal="y40"
          >
            <EyebrowPill label="FOLLOW OUR JOURNEY" variant="dark" />
            <h2 className="mod-display mod-h2 text-[#1c1c1a]">
              The MODÉRANE Community.
            </h2>
            <p className="text-[15px] leading-[1.6] text-[#6e6b65] max-w-[420px]">
              A little inspiration from our world and yours. Share your everyday
              looks with us.
            </p>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14px] font-medium text-[#1c1c1a] underline underline-offset-4 hover:opacity-70 transition-opacity pt-1"
            >
              {BRAND.instagramHandle}
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 w-full">
            {HOME_IMAGES.community.map((item, idx) => (
              <div
                key={item.src}
                data-reveal="y24"
                style={
                  { "--reveal-delay": `${idx * 0.06}s` } as React.CSSProperties
                }
              >
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mod-community-tile"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                  />
                </a>
              </div>
            ))}
          </div>

          <div data-reveal="y30">
            <ModButton
              label="Follow Along"
              href={BRAND.instagramUrl}
              external
              variant="outline"
            />
          </div>
        </div>
      </section>

      {/* 9. 4 Benefit Cards (01 - 04) */}
      <section className="w-full bg-[#f3f1ec] mod-section">
        <div className="mod-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOME_BENEFITS.map((item, idx) => (
              <BenefitCard
                key={item.number}
                number={item.number}
                title={item.title}
                body={item.body}
                variant="light"
                delay={idx * 0.08}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 10. Newsletter */}
      <NewsletterSection />
    </>
  );
}
