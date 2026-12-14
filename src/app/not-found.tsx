import React from "react";
import { EyebrowPill, ModButton, NewsletterSection } from "@/components/UI";

export default function NotFound() {
  return (
    <>
      <section className="w-full bg-[#f3f1ec] py-[96px] md:py-[128px] lg:py-[160px]">
        <div className="mod-container flex flex-col items-center text-center gap-6 max-w-[680px]">
          <EyebrowPill label="404" variant="dark" />
          <h1 className="mod-display mod-h1-page text-[#1c1c1a]">
            Looks Like You’ve Lost Your Way.
          </h1>
          <p className="text-[16px] leading-[1.65] text-[#6e6b65] max-w-[500px]">
            The page you’re looking for doesn’t exist or may have moved. Don’t
            worry, your next favorite find is just around the corner.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
            <ModButton label="Back to Home" href="/" variant="dark" />
            <ModButton
              label="Explore Collections"
              href="/women"
              variant="outline"
            />
          </div>
        </div>
      </section>
      <NewsletterSection />
    </>
  );
}
