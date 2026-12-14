import type { Metadata } from "next";
import React from "react";
import { ABOUT_IMAGES, ABOUT_PRINCIPLES } from "@/data/site";
import {
  BenefitCard,
  EyebrowPill,
  ModButton,
  NewsletterSection,
} from "@/components/UI";

export const metadata: Metadata = {
  title: "About MODÉRANE",
  description:
    "We believe the best wardrobe isn’t the biggest one. It’s the one that feels right, works effortlessly, and reflects who you are.",
};

export default function AboutPage() {
  return (
    <>
      {/* 1. Centered Story Hero (REF Node 1: y:50 0s, Node 2: fade 0.15s) */}
      <section className="w-full bg-[#f3f1ec] pt-[48px] md:pt-[64px] lg:pt-[80px] pb-[88px] lg:pb-[120px]">
        <div className="mod-container flex flex-col items-center gap-12 lg:gap-16">
          <div
            data-mount-reveal="y50"
            className="flex flex-col items-center text-center gap-6 max-w-[980px]"
          >
            <EyebrowPill label="THE STORY OF MODÉRANE" variant="dark" />
            <h1 className="mod-display mod-h1-page text-[#1c1c1a]">
              A Different Perspective on Everyday Fashion.
            </h1>
            <p className="text-[16px] leading-[1.65] text-[#6e6b65] max-w-[540px]">
              We believe the best wardrobe isn’t the biggest one. It’s the one
              that feels right, works effortlessly, and reflects who you are.
            </p>
            <div className="pt-1">
              <ModButton
                label="Explore Our Collections"
                href="/women"
                variant="dark"
              />
            </div>
          </div>

          <div
            data-mount-reveal="fade"
            style={{ "--reveal-delay": "0.15s" } as React.CSSProperties}
            className="w-full h-[380px] md:h-[520px] lg:h-[640px] rounded-[6px] overflow-hidden bg-[#e8e5df]"
          >
            <img
              src={ABOUT_IMAGES.hero}
              alt="MODÉRANE studio editorial portrait"
              className="w-full h-full object-cover"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      {/* 2. Who We Are Split */}
      <section className="w-full bg-[#f3f1ec] mod-section-bottom">
        <div className="mod-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div
              className="lg:col-span-6 flex flex-col items-start gap-6"
              data-reveal="y40"
            >
              <EyebrowPill label="WHO WE ARE" variant="dark" />
              <h2 className="mod-display mod-h2 text-[#1c1c1a] max-w-[480px]">
                Built Around the Things That Matter.
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#6e6b65] max-w-[480px]">
                MODÉRANE was created with a simple thought: everyday clothing
                should feel effortless. We bring together thoughtful design,
                versatile silhouettes, and carefully considered details to
                create pieces that belong in your everyday life.
              </p>
              <p className="text-[15px] leading-[1.7] text-[#6e6b65] max-w-[480px]">
                Our approach is rooted in simplicity, where every piece has a
                purpose and every detail matters.
              </p>
            </div>

            <div
              className="lg:col-span-6"
              data-reveal="y40"
              style={{ "--reveal-delay": "0.12s" } as React.CSSProperties}
            >
              <div className="w-full h-[460px] md:h-[600px] lg:h-[720px] rounded-[6px] overflow-hidden bg-[#e8e5df]">
                <img
                  src={ABOUT_IMAGES.whoWeAre}
                  alt="Considered fashion silhouette and tailoring"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Dark Principles Band — Less, But Better. */}
      <section className="w-full bg-[#1c1c1a] text-white mod-section">
        <div className="mod-container flex flex-col gap-12 lg:gap-14">
          <div
            data-reveal="y40"
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
          >
            <div className="flex flex-col items-start gap-5">
              <EyebrowPill label="WHAT WE BELIEVE" variant="light" />
              <h2 className="mod-display mod-h2 text-white">
                Less, But Better.
              </h2>
            </div>
            <p className="text-[15px] leading-[1.6] text-white/[0.62] max-w-[400px]">
              Four principles guide every piece we design, from the first sketch
              to the final stitch.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ABOUT_PRINCIPLES.map((item, idx) => (
              <BenefitCard
                key={item.number}
                number={item.number}
                title={item.title}
                body={item.body}
                variant="dark"
                delay={idx * 0.08}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Designed for Real Life + Our Promise */}
      <section className="w-full bg-[#f3f1ec] mod-section">
        <div className="mod-container flex flex-col gap-20 lg:gap-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div
              className="lg:col-span-6"
              data-reveal="y40"
              style={{ "--reveal-delay": "0.1s" } as React.CSSProperties}
            >
              <div className="w-full h-[380px] md:h-[460px] lg:h-[527px] rounded-[6px] overflow-hidden bg-[#e8e5df]">
                <img
                  src={ABOUT_IMAGES.realLife}
                  alt="Designed for real life editorial look"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div
              className="lg:col-span-6 flex flex-col items-start gap-5"
              data-reveal="y40"
              style={{ "--reveal-delay": "0.2s" } as React.CSSProperties}
            >
              <h3 className="mod-display mod-h3 text-[#1c1c1a]">
                Designed for Real Life.
              </h3>
              <p className="text-[15px] leading-[1.7] text-[#6e6b65] max-w-[440px]">
                From slow mornings to busy afternoons, our collections are made
                to fit naturally into the moments that make up your day.
              </p>
            </div>
          </div>

          {/* Our Promise Centered Statement */}
          <div
            data-reveal="y40"
            className="flex flex-col items-center text-center gap-6 max-w-[700px] mx-auto py-4"
          >
            <EyebrowPill label="OUR PROMISE" variant="dark" />
            <h2 className="mod-display mod-h2 text-[#1c1c1a]">
              A Wardrobe That Works With You.
            </h2>
            <p className="text-[16px] leading-[1.65] text-[#6e6b65] max-w-[540px]">
              Our promise is simple: create versatile essentials that make
              everyday dressing feel more intentional, comfortable, and
              personal.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Bottom Dark Editorial Banner */}
      <section className="w-full bg-[#f3f1ec] mod-section-bottom">
        <div className="mod-container">
          {/* REF Nodes 14 (Banner fade, 0s) + 15 (Text y:30, 0.15s) */}
          <div
            data-reveal="fade"
            className="relative w-full h-[420px] md:h-[480px] lg:h-[520px] rounded-[6px] overflow-hidden bg-[#1c1c1a] flex items-end p-8 md:p-12 lg:p-16"
          >
            <img
              src={ABOUT_IMAGES.ctaBanner}
              alt="Find Your Everyday Essentials editorial"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(20,20,18,0.12) 20%, rgba(20,20,18,0.68) 100%)",
              }}
            />
            <div
              data-reveal="y30"
              style={{ "--reveal-delay": "0.15s" } as React.CSSProperties}
              className="relative z-10 flex flex-col items-start gap-5 max-w-[540px]"
            >
              <h2 className="mod-display mod-h2 text-white">
                Find Your Everyday Essentials.
              </h2>
              <p className="text-[15px] leading-[1.6] text-white/[0.82] max-w-[420px]">
                Discover the pieces that make getting dressed feel effortless.
              </p>
              <div className="pt-1">
                <ModButton
                  label="Shop the Collection"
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
