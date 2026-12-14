import React from "react";
import Link from "next/link";
import { BRAND, FOOTER_COLUMNS } from "@/data/site";

export function Footer() {
  return (
    <footer className="w-full bg-[#1c1c1a] text-white pt-[72px] md:pt-[80px] lg:pt-[96px] pb-[28px] lg:pb-[32px]">
      <div className="mod-container flex flex-col gap-14 lg:gap-[72px]">
        {/* Top Row: Brand & Contact Left, 3 Navigation Columns Right */}
        <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-16">
          <div className="flex flex-col gap-6 max-w-[360px]">
            <Link
              href="/"
              className="text-[18px] font-semibold tracking-[0.14em] text-white uppercase no-underline"
            >
              {BRAND.name}
            </Link>
            <p className="text-[14px] leading-[1.6] text-white/[0.62]">
              {BRAND.tagline}
            </p>
            <div className="flex flex-col gap-2 text-[14px] text-white/[0.82]">
              <a
                href={`mailto:${BRAND.email}`}
                className="hover:text-white transition-colors w-fit"
              >
                {BRAND.email}
              </a>
              <a
                href={BRAND.phoneHref}
                className="hover:text-white transition-colors w-fit tnum"
              >
                {BRAND.phone}
              </a>
              <p className="text-white/[0.62] pt-1">{BRAND.addressFull}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-10 lg:flex-1 lg:max-w-[740px]">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="flex flex-col gap-[14px]">
                <h3 className="text-[11px] font-medium tracking-[0.16em] text-white/[0.48] uppercase">
                  {col.title}
                </h3>
                <ul className="flex flex-col gap-3">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-[14px] text-white/[0.82] hover:text-white transition-colors no-underline"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Giant Edge-to-Edge Wordmark */}
        <div className="w-full overflow-hidden pt-2">
          <p
            aria-hidden="true"
            className="mod-display font-semibold text-white uppercase select-none leading-[0.88] tracking-[-0.025em] text-center whitespace-nowrap"
            style={{ fontSize: "clamp(52px, 16.2vw, 240px)" }}
          >
            {BRAND.name}
          </p>
        </div>

        {/* Bottom Hairline Legal & Social Row */}
        <div className="pt-6 border-t border-white/[0.14] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[13px] text-white/[0.62]">
          <div className="flex items-center gap-[22px]">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-white transition-colors"
            >
              Instagram
            </a>
            <a
              href={BRAND.pinterestUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-white transition-colors"
            >
              Pinterest
            </a>
            <a
              href={BRAND.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-white transition-colors"
            >
              TikTok
            </a>
          </div>

          <p className="tnum">{BRAND.copyright}</p>

          <div className="flex items-center gap-[22px]">
            <Link
              href="/legal/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/legal/terms-of-service"
              className="hover:text-white transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
