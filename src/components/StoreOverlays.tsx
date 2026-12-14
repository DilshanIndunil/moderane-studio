"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { X, Plus, Minus, Trash2, Search, CheckCircle2, ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";
import { JOURNAL_ARTICLES } from "@/data/journal";
import { BRAND } from "@/data/site";
import { ModButton } from "./UI";

export function StoreOverlays() {
  const {
    items,
    itemCount,
    subtotal,
    cartOpen,
    setCartOpen,
    searchOpen,
    setSearchOpen,
    accountOpen,
    setAccountOpen,
    updateQuantity,
    removeItem,
    clearCart,
  } = useStore();

  const [query, setQuery] = useState("");
  const [orderPlaced, setOrderPlaced] = useState<string | null>(null);
  const [accountTab, setAccountTab] = useState<"signin" | "create">("signin");
  const [accountMessage, setAccountMessage] = useState<string | null>(null);

  const freeShippingRemaining = Math.max(
    0,
    BRAND.freeShippingThreshold - subtotal
  );
  const shippingProgress = Math.min(
    100,
    Math.round((subtotal / BRAND.freeShippingThreshold) * 100)
  );

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        products: PRODUCTS.slice(0, 6),
        articles: JOURNAL_ARTICLES.slice(0, 3),
      };
    }
    return {
      products: PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      ).slice(0, 8),
      articles: JOURNAL_ARTICLES.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q)
      ).slice(0, 4),
    };
  }, [query]);

  const handleCheckout = () => {
    const code = `MOD-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderPlaced(code);
    clearCart();
  };

  return (
    <>
      {/* 1. Slide-Out Shopping Bag Drawer */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
          onClick={() => {
            setCartOpen(false);
            setOrderPlaced(null);
          }}
        >
          <aside
            role="dialog"
            aria-label="Shopping Bag"
            className="w-full max-w-[440px] h-full bg-[#f3f1ec] text-[#1c1c1a] flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#d9d5cd]">
              <h2 className="mod-display text-[20px] font-medium">
                Shopping Bag{" "}
                <span className="text-[#6e6b65] font-normal tnum">
                  ({itemCount})
                </span>
              </h2>
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false);
                  setOrderPlaced(null);
                }}
                aria-label="Close shopping bag"
                className="p-1.5 rounded-full hover:bg-[#e8e5df] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.6} />
              </button>
            </div>

            {/* Complimentary Shipping Progress */}
            {!orderPlaced && (
              <div className="px-6 py-3.5 bg-[#e8e5df]/70 border-b border-[#d9d5cd]">
                <p className="text-[12px] text-[#1c1c1a] mb-2">
                  {freeShippingRemaining === 0
                    ? "You’ve unlocked complimentary standard shipping."
                    : `Add $${freeShippingRemaining} more for complimentary standard shipping.`}
                </p>
                <div className="h-[3px] w-full bg-[#d9d5cd] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#1c1c1a] transition-all duration-500 ease-out"
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Items List or Empty / Order Confirmed State */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {orderPlaced ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-8">
                  <CheckCircle2 className="w-10 h-10 text-[#1c1c1a]" strokeWidth={1.5} />
                  <h3 className="mod-display text-[26px] text-[#1c1c1a]">
                    Order Confirmed.
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-[#6e6b65] max-w-[300px]">
                    Thank you for shopping with MODÉRANE. Your reference number is{" "}
                    <strong className="text-[#1c1c1a] tnum">{orderPlaced}</strong>.
                    A confirmation email is on its way.
                  </p>
                  <div className="pt-2">
                    <ModButton
                      label="Continue Shopping"
                      variant="dark"
                      onClick={() => {
                        setOrderPlaced(null);
                        setCartOpen(false);
                      }}
                    />
                  </div>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-10">
                  <p className="mod-display text-[22px] text-[#1c1c1a]">
                    Your bag is currently empty.
                  </p>
                  <p className="text-[14px] text-[#6e6b65] max-w-[280px] leading-[1.6]">
                    Explore timeless everyday pieces designed to work effortlessly together.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <ModButton
                      label="Shop Women"
                      href="/women"
                      variant="dark"
                    />
                    <ModButton
                      label="Shop Men"
                      href="/men"
                      variant="outline"
                    />
                  </div>
                </div>
              ) : (
                <ul className="flex flex-col divide-y divide-[#d9d5cd]">
                  {items.map((item) => (
                    <li key={item.key} className="py-5 first:pt-0 flex gap-4">
                      <Link
                        href={`/shop/${item.slug}`}
                        onClick={() => setCartOpen(false)}
                        className="w-[76px] h-[96px] rounded-[6px] overflow-hidden bg-[#e8e5df] shrink-0"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <Link
                              href={`/shop/${item.slug}`}
                              onClick={() => setCartOpen(false)}
                              className="text-[14px] font-medium text-[#1c1c1a] hover:underline truncate block"
                            >
                              {item.name}
                            </Link>
                            <p className="text-[12px] text-[#6e6b65] mt-0.5">
                              {item.color} · Size {item.size}
                            </p>
                          </div>
                          <p className="text-[14px] font-medium tnum shrink-0">
                            ${item.price * item.quantity}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-3">
                          <div className="inline-flex items-center border border-[#d9d5cd] rounded-full bg-white">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, -1)}
                              aria-label="Decrease quantity"
                              className="w-7 h-7 flex items-center justify-center hover:bg-[#e8e5df] rounded-l-full cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 text-[13px] font-medium tnum">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, 1)}
                              aria-label="Increase quantity"
                              className="w-7 h-7 flex items-center justify-center hover:bg-[#e8e5df] rounded-r-full cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#6e6b65] hover:text-[#1c1c1a] transition-colors p-1 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" strokeWidth={1.6} />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Totals */}
            {!orderPlaced && items.length > 0 && (
              <div className="px-6 py-5 border-t border-[#d9d5cd] bg-white flex flex-col gap-4">
                <div className="flex items-center justify-between text-[14px]">
                  <span className="text-[#6e6b65]">Shipping</span>
                  <span className="font-medium">
                    {freeShippingRemaining === 0 ? "Complimentary" : "$12"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[16px] font-medium">
                  <span>Subtotal</span>
                  <span className="tnum">
                    $
                    {freeShippingRemaining === 0
                      ? subtotal
                      : subtotal + 12}
                  </span>
                </div>
                <ModButton
                  label="Proceed to Checkout"
                  variant="dark"
                  className="w-full"
                  onClick={handleCheckout}
                />
                <p className="text-[11px] text-center text-[#6e6b65]">
                  Complimentary shipping over $100 · Easy 30-day returns
                </p>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* 2. Live Catalog Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/45 backdrop-blur-[2px]"
          onClick={() => setSearchOpen(false)}
        >
          <div
            role="dialog"
            aria-label="Search MODÉRANE"
            className="w-full max-w-[720px] max-h-[80vh] bg-[#f3f1ec] rounded-[10px] border border-[#d9d5cd] shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#d9d5cd] bg-white">
              <Search className="w-4 h-4 text-[#6e6b65] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search shirts, knitwear, trousers, or journal stories..."
                className="flex-1 bg-transparent text-[15px] text-[#1c1c1a] placeholder:text-[#6e6b65] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-1 text-[#6e6b65] hover:text-[#1c1c1a] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-5 flex flex-col gap-6">
              <div>
                <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#6e6b65] mb-3">
                  {query.trim() ? "Matching Pieces" : "Popular Essentials"}
                </p>
                {searchResults.products.length === 0 ? (
                  <p className="text-[14px] text-[#6e6b65]">
                    No pieces found matching “{query}”.
                  </p>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {searchResults.products.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/shop/${p.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center gap-3 p-2 rounded-[6px] bg-white/70 hover:bg-white transition-colors border border-transparent hover:border-[#d9d5cd]"
                      >
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-12 h-14 rounded-[4px] object-cover shrink-0 bg-[#e8e5df]"
                        />
                        <div className="min-w-0">
                          <p className="text-[13px] font-medium text-[#1c1c1a] truncate">
                            {p.name}
                          </p>
                          <p className="text-[12px] text-[#6e6b65] tnum">
                            {p.priceFormatted}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {searchResults.articles.length > 0 && (
                <div>
                  <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#6e6b65] mb-3">
                    From the Journal
                  </p>
                  <div className="flex flex-col gap-2">
                    {searchResults.articles.map((a) => (
                      <Link
                        key={a.slug}
                        href={`/journal/${a.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between px-3 py-2.5 rounded-[6px] bg-white/70 hover:bg-white transition-colors"
                      >
                        <div>
                          <p className="text-[13px] font-medium text-[#1c1c1a]">
                            {a.title}
                          </p>
                          <p className="text-[11px] text-[#6e6b65] uppercase tracking-[0.1em]">
                            {a.category} · {a.readTime}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#6e6b65] shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 3. Account Sign-In Modal */}
      {accountOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-[2px]"
          onClick={() => {
            setAccountOpen(false);
            setAccountMessage(null);
          }}
        >
          <div
            role="dialog"
            aria-label="MODÉRANE Account"
            className="w-full max-w-[440px] bg-[#f3f1ec] rounded-[10px] border border-[#d9d5cd] p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <p className="text-[13px] font-semibold tracking-[0.14em] uppercase">
                {BRAND.name} Account
              </p>
              <button
                type="button"
                onClick={() => {
                  setAccountOpen(false);
                  setAccountMessage(null);
                }}
                aria-label="Close account modal"
                className="p-1 text-[#6e6b65] hover:text-[#1c1c1a] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex gap-2 p-1 rounded-full bg-[#e8e5df] mb-6">
              <button
                type="button"
                onClick={() => {
                  setAccountTab("signin");
                  setAccountMessage(null);
                }}
                className={`flex-1 py-2 text-[13px] font-medium rounded-full transition-colors cursor-pointer ${
                  accountTab === "signin"
                    ? "bg-[#1c1c1a] text-white"
                    : "text-[#6e6b65]"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setAccountTab("create");
                  setAccountMessage(null);
                }}
                className={`flex-1 py-2 text-[13px] font-medium rounded-full transition-colors cursor-pointer ${
                  accountTab === "create"
                    ? "bg-[#1c1c1a] text-white"
                    : "text-[#6e6b65]"
                }`}
              >
                Create Account
              </button>
            </div>

            {accountMessage ? (
              <div className="p-5 rounded-[6px] bg-white border border-[#d9d5cd] text-center flex flex-col gap-3">
                <p className="text-[14px] text-[#1c1c1a] font-medium">
                  {accountMessage}
                </p>
                <ModButton
                  label="Return to Store"
                  variant="dark"
                  className="mx-auto"
                  onClick={() => {
                    setAccountOpen(false);
                    setAccountMessage(null);
                  }}
                />
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setAccountMessage(
                    accountTab === "signin"
                      ? "Welcome back to MODÉRANE. Your saved wardrobe and bag are synced."
                      : "Your MODÉRANE membership has been created. Enjoy complimentary shipping over $100."
                  );
                }}
                className="flex flex-col gap-4"
              >
                {accountTab === "create" && (
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[12px] font-medium text-[#6e6b65]">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Alex Morgan"
                      className="w-full px-4 py-3 rounded-[6px] bg-white border border-[#d9d5cd] text-[14px] focus:outline-none focus:border-[#1c1c1a]"
                    />
                  </div>
                )}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-medium text-[#6e6b65]">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-[6px] bg-white border border-[#d9d5cd] text-[14px] focus:outline-none focus:border-[#1c1c1a]"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-medium text-[#6e6b65]">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    className="w-full px-4 py-3 rounded-[6px] bg-white border border-[#d9d5cd] text-[14px] focus:outline-none focus:border-[#1c1c1a]"
                  />
                </div>
                <ModButton
                  type="submit"
                  variant="dark"
                  label={accountTab === "signin" ? "Sign In" : "Create Account"}
                  className="w-full mt-2"
                />
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
