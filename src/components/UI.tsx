"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import type { Product } from "@/data/products";
import { TICKER_ITEMS } from "@/data/site";

export type ButtonVariant = "dark" | "light" | "outline" | "outline-light";

interface ModButtonProps {
  label: string;
  href?: string;
  external?: boolean;
  variant?: ButtonVariant;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  disabled?: boolean;
  submitSize?: boolean;
}

export function ModButton({
  label,
  href,
  external,
  variant = "dark",
  onClick,
  type = "button",
  className = "",
  disabled = false,
  submitSize = false,
}: ModButtonProps) {
  const variantClass =
    variant === "dark"
      ? "mod-btn-dark"
      : variant === "light"
      ? "mod-btn-light"
      : variant === "outline"
      ? "mod-btn-outline"
      : "mod-btn-outline-light";

  const fullClass = `mod-btn ${variantClass} ${
    submitSize ? "mod-btn-submit" : ""
  } ${disabled ? "opacity-60 pointer-events-none" : ""} ${className}`;

  const content = (
    <>
      <span>{label}</span>
      <span className="mod-btn-dot" aria-hidden="true" />
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={fullClass}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={fullClass}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={fullClass}
    >
      {content}
    </button>
  );
}

export function EyebrowPill({
  label,
  variant = "dark",
  className = "",
}: {
  label: string;
  variant?: "dark" | "light";
  className?: string;
}) {
  return (
    <span
      className={`mod-eyebrow ${
        variant === "dark" ? "mod-eyebrow-dark" : "mod-eyebrow-light"
      } ${className}`}
    >
      {label}
    </span>
  );
}

export function ProductCard({
  product,
  onDark = false,
  delay = 0,
}: {
  product: Product;
  onDark?: boolean;
  delay?: number;
}) {
  return (
    <div
      data-reveal="y30"
      style={
        delay > 0
          ? ({ "--reveal-delay": `${delay}s` } as React.CSSProperties)
          : undefined
      }
    >
      <Link href={`/shop/${product.slug}`} className="mod-product-card">
        <div
          className={`mod-product-media ${
            onDark ? "mod-product-media-dark" : ""
          }`}
        >
          <img
            src={product.image}
            alt={product.name}
            className="mod-product-img"
            decoding="async"
          />
          <span className="mod-product-tag">View piece</span>
        </div>
        <div className="flex items-start justify-between gap-4 w-full">
          <div className="min-w-0 flex-1 flex flex-col gap-[6px]">
            <p
              className={`text-[15px] font-medium leading-[1.3] tracking-[-0.01em] truncate ${
                onDark ? "text-white" : "text-[#1c1c1a]"
              }`}
            >
              {product.name}
            </p>
            <p
              className={`text-[13px] font-normal leading-[1.3] truncate ${
                onDark ? "text-white/[0.62]" : "text-[#6e6b65]"
              }`}
            >
              {product.category}
            </p>
          </div>
          <p
            className={`text-[15px] font-medium leading-[1.3] tnum shrink-0 ${
              onDark ? "text-white" : "text-[#1c1c1a]"
            }`}
          >
            {product.priceFormatted}
          </p>
        </div>
      </Link>
    </div>
  );
}

export function CategoryCard({
  title,
  body,
  ctaLabel,
  href,
  image,
  delay = 0,
}: {
  title: string;
  body: string;
  ctaLabel: string;
  href: string;
  image: string;
  delay?: number;
}) {
  return (
    <div
      data-reveal="y40"
      style={
        delay > 0
          ? ({ "--reveal-delay": `${delay}s` } as React.CSSProperties)
          : undefined
      }
    >
      <div className="mod-category-card group">
        <img
          src={image}
          alt={title}
          className="mod-category-img"
          decoding="async"
        />
        <div className="mod-category-shade" />
        <div className="relative z-10 flex flex-col items-start gap-4 max-w-[440px]">
          <h3 className="mod-display text-[44px] md:text-[52px] leading-[1.04] tracking-[-0.03em] text-white">
            {title}
          </h3>
          <p className="text-[15px] leading-[1.6] text-white/[0.82]">{body}</p>
          <div className="h-[6px]" />
          <ModButton label={ctaLabel} href={href} variant="light" />
        </div>
      </div>
    </div>
  );
}

export function BenefitCard({
  number,
  title,
  body,
  variant = "light",
  delay = 0,
}: {
  number: string;
  title: string;
  body: string;
  variant?: "light" | "dark";
  delay?: number;
}) {
  const isDark = variant === "dark";
  return (
    <div
      data-reveal="y30"
      style={
        delay > 0
          ? ({ "--reveal-delay": `${delay}s` } as React.CSSProperties)
          : undefined
      }
    >
      <div
        className={`mod-benefit-card ${
          isDark ? "mod-benefit-dark" : "mod-benefit-light"
        }`}
      >
        <span
          className={`text-[13px] font-medium leading-none tnum ${
            isDark ? "text-white/[0.62]" : "text-[#6e6b65]"
          }`}
        >
          {number}
        </span>
        <div className="flex flex-col gap-[10px]">
          <h3
            className={`mod-display text-[22px] leading-[1.2] tracking-[-0.02em] ${
              isDark ? "text-white" : "text-[#1c1c1a]"
            }`}
          >
            {title}
          </h3>
          <p
            className={`text-[14px] leading-[1.55] ${
              isDark ? "text-white/[0.62]" : "text-[#6e6b65]"
            }`}
          >
            {body}
          </p>
        </div>
      </div>
    </div>
  );
}

function AsteriskIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
      className="shrink-0 text-white"
    >
      <line x1="12" y1="3" x2="12" y2="21" />
      <line x1="4.2" y1="7.5" x2="19.8" y2="16.5" />
      <line x1="19.8" y1="7.5" x2="4.2" y2="16.5" />
    </svg>
  );
}

export function Ticker() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const segRef = useRef<HTMLDivElement | null>(null);
  const animRef = useRef<Animation | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    const seg = segRef.current;
    if (!track || !seg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const startAnim = () => {
      const segW = seg.getBoundingClientRect().width;
      if (!segW) return;
      // Verbatim Framer tickerEffectVelocity: 45 px/sec
      const durationMs = (segW / 45) * 1000;
      animRef.current?.cancel();
      animRef.current = track.animate(
        [
          { transform: "translate3d(0px, 0, 0)" },
          { transform: `translate3d(-${segW}px, 0, 0)` },
        ],
        {
          duration: durationMs,
          iterations: Infinity,
          easing: "linear",
        }
      );
    };

    startAnim();
    const ro = new ResizeObserver(startAnim);
    ro.observe(seg);
    return () => {
      ro.disconnect();
      animRef.current?.cancel();
    };
  }, []);

  const renderSegment = (withRef: boolean) => (
    <div
      ref={withRef ? segRef : undefined}
      className="flex items-center gap-10 pr-10 shrink-0"
    >
      {TICKER_ITEMS.map((item) => (
        <React.Fragment key={item}>
          <span className="mod-display text-[22px] md:text-[26px] leading-none tracking-[-0.02em] text-white whitespace-nowrap">
            {item}
          </span>
          <AsteriskIcon />
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <section
      aria-label="Store highlights"
      className="w-full h-[72px] bg-[#1c1c1a] flex items-center overflow-hidden select-none"
      onMouseEnter={() => {
        // Verbatim Framer tickerEffectHoverModifier: 40 (slows gently to 40% speed)
        if (animRef.current) animRef.current.playbackRate = 0.4;
      }}
      onMouseLeave={() => {
        if (animRef.current) animRef.current.playbackRate = 1;
      }}
    >
      <div ref={trackRef} className="mod-ticker-track">
        {renderSegment(true)}
        {renderSegment(false)}
        {renderSegment(false)}
      </div>
    </section>
  );
}

export function NewsletterSection({
  title = "A Little More Style in Your Inbox.",
  subtitle = "Be the first to discover new arrivals, exclusive offers, and stories from the world of MODÉRANE.",
}: {
  title?: string;
  subtitle?: string;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || status !== "idle") return;
    setStatus("loading");
    window.setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 650);
  };

  return (
    <section className="w-full bg-[#e8e5df] mod-section-newsletter">
      <div className="mod-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-6 flex flex-col items-start gap-5" data-reveal="newsletter">
            <EyebrowPill label="STAY IN THE LOOP" variant="dark" />
            <h2 className="mod-display mod-h2 text-[#1c1c1a] max-w-[520px]">
              {title}
            </h2>
            <p className="text-[15px] leading-[1.6] text-[#6e6b65] max-w-[460px]">
              {subtitle}
            </p>
          </div>

          <div
            className="lg:col-span-6 flex flex-col gap-3 w-full lg:max-w-[540px] lg:ml-auto"
            data-reveal="newsletter"
            style={{ "--reveal-delay": "0.12s" } as React.CSSProperties}
          >
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-white rounded-[28px] sm:rounded-full p-2 border border-[#d9d5cd]"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "success") setStatus("idle");
                }}
                placeholder="Enter your email address"
                className="flex-1 bg-transparent px-4 py-2.5 text-[14px] text-[#1c1c1a] placeholder:text-[#6e6b65]/80 focus:outline-none min-w-0"
              />
              <ModButton
                type="submit"
                submitSize
                variant="dark"
                disabled={status === "loading"}
                label={
                  status === "loading"
                    ? "Sending…"
                    : status === "success"
                    ? "Thank you"
                    : "Subscribe"
                }
              />
            </form>
            <p className="text-[12px] leading-[1.5] text-[#6e6b65] px-2">
              {status === "success"
                ? "Welcome to MODÉRANE. You’re on the list for new arrivals and editorial dispatches."
                : "By subscribing, you agree to receive occasional updates from MODÉRANE. You can unsubscribe anytime."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
