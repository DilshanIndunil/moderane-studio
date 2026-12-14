import type { Metadata } from "next";
import React from "react";
import { getProductsByGender } from "@/data/products";
import { COLLECTION_IMAGES } from "@/data/site";
import { EyebrowPill, ModButton, NewsletterSection } from "@/components/UI";
import { CollectionGridClient } from "@/components/CollectionGridClient";

export const metadata: Metadata = {
  title: "Men’s Collection",
  description:
    "Discover modern wardrobe essentials built around clean lines, relaxed fits, and everyday versatility.",
};

export default function MenPage() {
  const products = getProductsByGender("men");

  return (
    <>
      {/* Split Collection Hero */}
      <section className="w-full bg-[#f3f1ec] pt-[40px] md:pt-[56px] lg:pt-[64px] pb-[64px] lg:pb-[88px]">
        <div className="mod-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* REF Node 1: Hero Text Block (y:50 -> 0, delay:0s, 0.9s) */}
            <div
              data-mount-reveal="y50"
              className="lg:col-span-6 flex flex-col items-start gap-6"
            >
              <EyebrowPill label="THE MEN’S COLLECTION" variant="dark" />
              <h1 className="mod-display mod-h1-page text-[#1c1c1a] max-w-[580px]">
                Effortless Style Starts Here.
              </h1>
              <p className="text-[15px] leading-[1.65] text-[#6e6b65] max-w-[440px]">
                Discover modern wardrobe essentials built around clean lines,
                relaxed fits, and everyday versatility.
              </p>
              <div className="pt-2">
                <ModButton
                  label="Shop the Collection"
                  href="#collection"
                  variant="dark"
                />
              </div>
            </div>

            {/* REF Node 2: Hero Image (fade, delay:0.15s, 0.9s) */}
            <div
              className="lg:col-span-6"
              data-mount-reveal="fade"
              style={{ "--reveal-delay": "0.15s" } as React.CSSProperties}
            >
              <div className="w-full h-[420px] sm:h-[520px] lg:h-[620px] rounded-[6px] overflow-hidden bg-[#e8e5df]">
                <img
                  src={COLLECTION_IMAGES.menHero}
                  alt="MODÉRANE Men’s Collection editorial look"
                  className="w-full h-full object-cover"
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section
        id="collection"
        className="w-full bg-[#f3f1ec] pb-[88px] lg:pb-[120px] scroll-mt-[88px]"
      >
        <div className="mod-container">
          <CollectionGridClient products={products} />
        </div>
      </section>

      {/* Editorial Built for the Everyday Banner */}
      <section className="w-full bg-[#f3f1ec] mod-section-bottom">
        <div className="mod-container">
          {/* REF Node 4 (Banner fade, 0s) + Node 5 (Text y:30, 0.15s) */}
          <div
            data-reveal="fade"
            className="relative w-full h-[440px] md:h-[540px] lg:h-[600px] rounded-[6px] overflow-hidden bg-[#1c1c1a] flex items-end p-8 md:p-12 lg:p-16"
          >
            <img
              src={COLLECTION_IMAGES.menBanner}
              alt="Built for the Everyday men’s editorial"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(20,20,18,0.08) 25%, rgba(20,20,18,0.68) 100%)",
              }}
            />
            <div
              data-reveal="y30"
              style={{ "--reveal-delay": "0.15s" } as React.CSSProperties}
              className="relative z-10 flex flex-col items-start gap-5 max-w-[540px]"
            >
              <h2 className="mod-display mod-h2 text-white">
                Built for the Everyday.
              </h2>
              <p className="text-[15px] leading-[1.6] text-white/[0.82] max-w-[440px]">
                A collection of versatile essentials that make everyday dressing
                simple, comfortable, and considered.
              </p>
              <div className="pt-1">
                <ModButton
                  label="Discover More"
                  href="/women"
                  variant="light"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
