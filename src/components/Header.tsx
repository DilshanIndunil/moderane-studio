"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, User, ShoppingBag, Menu, X } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/data/site";
import { useStore } from "@/context/StoreContext";

export function Header() {
  const pathname = usePathname();
  const { itemCount, setCartOpen, setSearchOpen, setAccountOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#f3f1ec]/95 backdrop-blur-sm border-b border-[#d9d5cd]">
      <div className="mod-container">
        <div className="relative flex items-center justify-between h-[63px] lg:h-[71px]">
          {/* Left Wordmark */}
          <Link
            href="/"
            className="text-[18px] font-semibold tracking-[0.14em] text-[#1c1c1a] uppercase no-underline shrink-0"
          >
            {BRAND.name}
          </Link>

          {/* Center Desktop Links (absolutely centered like Framer) */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-9 absolute left-1/2 -translate-x-1/2"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`mod-nav-link ${
                    active ? "mod-nav-link-active" : ""
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search collection"
              className="p-1 text-[#1c1c1a] hover:opacity-65 transition-opacity cursor-pointer"
            >
              <Search className="w-[19px] h-[19px]" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={() => setAccountOpen(true)}
              aria-label="Account"
              className="hidden sm:inline-flex p-1 text-[#1c1c1a] hover:opacity-65 transition-opacity cursor-pointer"
            >
              <User className="w-[19px] h-[19px]" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Shopping bag, ${itemCount} items`}
              className="inline-flex items-center gap-1.5 text-[#1c1c1a] hover:opacity-65 transition-opacity cursor-pointer"
            >
              <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.6} />
              <span className="text-[13px] font-medium tnum">
                ({itemCount})
              </span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-6 h-6 text-[#1c1c1a] cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" strokeWidth={1.6} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.6} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Collapsible Drawer (exact 0.45s cubic-bezier smooth slide) */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobileOpen
            ? "max-h-[420px] opacity-100 border-t border-[#d9d5cd]"
            : "max-h-0 opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="mod-container py-5 pb-9 flex flex-col gap-[22px]"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[18px] leading-none text-[#1c1c1a] no-underline ${
                  active ? "font-medium underline underline-offset-4" : "font-normal"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-4 border-t border-[#d9d5cd] flex items-center gap-5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setAccountOpen(true);
              }}
              className="inline-flex items-center gap-2 text-[14px] text-[#1c1c1a] cursor-pointer"
            >
              <User className="w-4 h-4" strokeWidth={1.6} />
              <span>Account</span>
            </button>
            <Link
              href="/contact"
              className="text-[14px] text-[#6e6b65] hover:text-[#1c1c1a]"
            >
              Contact
            </Link>
            <Link
              href="/faq"
              className="text-[14px] text-[#6e6b65] hover:text-[#1c1c1a]"
            >
              FAQ
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
