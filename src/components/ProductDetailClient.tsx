"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Minus, Plus, Star, X } from "lucide-react";
import type { Product } from "@/data/products";
import { COLOR_SWATCH_MAP, SIZE_GUIDE_ROWS } from "@/data/site";
import { useStore } from "@/context/StoreContext";
import { ModButton } from "./UI";

export function ProductDetailClient({ product }: { product: Product }) {
  const { addItem } = useStore();
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0] || "Ivory"
  );
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const handleAdd = () => {
    addItem({
      slug: product.slug,
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      color: selectedColor,
      size: selectedSize,
      quantity,
    });
  };

  const genderHref = product.gender === "men" ? "/men" : "/women";

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* REF Node 1: Left Sticky Product Image (fade, 0s) */}
        <div
          className="lg:col-span-6 lg:sticky lg:top-[104px]"
          data-mount-reveal="fade"
        >
          <div className="w-full aspect-[4/5] rounded-[6px] overflow-hidden bg-[#e8e5df]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* REF Node 2: Right Product Details (y:30, delay:0.1s) */}
        <div
          className="lg:col-span-6 flex flex-col gap-7"
          data-mount-reveal="y30"
          style={{ "--reveal-delay": "0.1s" } as React.CSSProperties}
        >
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[13px] text-[#6e6b65]"
          >
            <Link
              href="/"
              className="underline underline-offset-4 hover:text-[#1c1c1a] transition-colors"
            >
              Home
            </Link>
            <span>/</span>
            <Link
              href={genderHref}
              className="underline underline-offset-4 hover:text-[#1c1c1a] transition-colors"
            >
              Shop
            </Link>
            <span>/</span>
            <span>{product.breadcrumbCategory}</span>
            <span>/</span>
            <span className="text-[#1c1c1a] font-medium">{product.name}</span>
          </nav>

          {/* Eyebrow + Title + Price & Rating */}
          <div className="flex flex-col gap-3">
            <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#6e6b65]">
              {product.eyebrow}
            </p>
            <h1 className="mod-display text-[38px] sm:text-[46px] leading-[1.05] tracking-[-0.03em] text-[#1c1c1a]">
              {product.name}
            </h1>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <span className="text-[28px] font-medium leading-none tnum text-[#1c1c1a]">
                {product.priceFormatted}
              </span>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5 text-[#1c1c1a]">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star
                      key={idx}
                      className="w-3.5 h-3.5"
                      strokeWidth={1.4}
                    />
                  ))}
                </div>
                <span className="text-[13px] font-medium text-[#1c1c1a] tnum">
                  {product.rating}
                </span>
                <span className="text-[13px] text-[#6e6b65] tnum">/ 5</span>
                <span className="text-[13px] text-[#6e6b65] tnum">
                  {product.reviews}
                </span>
              </div>
            </div>
          </div>

          <p className="text-[15px] leading-[1.65] text-[#6e6b65]">
            {product.description}
          </p>

          <div className="h-[1px] w-full bg-[#d9d5cd]" />

          {/* Color Selector */}
          <div className="flex flex-col gap-3">
            <span className="text-[13px] font-medium text-[#1c1c1a]">Color</span>
            <div className="flex flex-wrap gap-2.5">
              {product.colors.map((color) => {
                const active = selectedColor === color;
                const hex = COLOR_SWATCH_MAP[color] || "#e8e5df";
                return (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                      active
                        ? "border border-[#1c1c1a] bg-[#f3f1ec] text-[#1c1c1a]"
                        : "border border-[#d9d5cd] bg-transparent text-[#1c1c1a] hover:border-[#1c1c1a]/60"
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                      style={{ backgroundColor: hex }}
                    />
                    <span>{color}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector + Size Guide */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-medium text-[#1c1c1a]">
                Size
              </span>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="text-[13px] text-[#1c1c1a] underline underline-offset-4 hover:opacity-70 transition-opacity cursor-pointer"
              >
                View Size Guide
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[52px] h-[38px] px-4 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-[#1c1c1a] text-white border border-[#1c1c1a]"
                        : "bg-transparent text-[#1c1c1a] border border-[#d9d5cd] hover:border-[#1c1c1a]"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity Stepper */}
          <div className="flex flex-col gap-3">
            <span className="text-[13px] font-medium text-[#1c1c1a]">
              Quantity
            </span>
            <div className="inline-flex items-center justify-between w-[132px] h-[42px] px-4 rounded-full border border-[#d9d5cd]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="text-[#1c1c1a] hover:opacity-60 transition-opacity cursor-pointer p-1"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-[14px] font-medium tnum">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                aria-label="Increase quantity"
                className="text-[#1c1c1a] hover:opacity-60 transition-opacity cursor-pointer p-1"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <ModButton
              label="Add to Bag"
              variant="dark"
              className="w-full"
              onClick={handleAdd}
            />
            <ModButton
              label="Buy Now"
              variant="outline"
              className="w-full"
              onClick={handleAdd}
            />
          </div>

          {/* Product Information Card */}
          <div className="p-6 rounded-[6px] bg-[#e8e5df]/80 border border-[#d9d5cd]/70 flex flex-col gap-2">
            <p className="text-[14px] font-medium text-[#1c1c1a]">
              Product Information
            </p>
            <p className="text-[14px] leading-[1.6] text-[#6e6b65]">
              {product.productInfo}
            </p>
          </div>
        </div>
      </div>

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-[2px]"
          onClick={() => setSizeGuideOpen(false)}
        >
          <div
            role="dialog"
            aria-label="Size Guide"
            className="w-full max-w-[540px] bg-[#f3f1ec] rounded-[10px] border border-[#d9d5cd] p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#6e6b65]">
                  FIT & MEASUREMENTS
                </p>
                <h2 className="mod-display text-[26px] text-[#1c1c1a] mt-1">
                  Size Guide
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                aria-label="Close size guide"
                className="p-1.5 rounded-full hover:bg-[#e8e5df] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-[14px] leading-[1.6] text-[#6e6b65] mb-5">
              MODÉRANE pieces are cut for a clean, modern everyday fit. If you
              are between sizes, size up for a relaxed drape or size down for a
              closer silhouette.
            </p>

            <div className="overflow-x-auto rounded-[6px] border border-[#d9d5cd] bg-white">
              <table className="w-full text-left border-collapse text-[13px] tnum">
                <thead>
                  <tr className="border-b border-[#d9d5cd] bg-[#e8e5df]/60 text-[#1c1c1a]">
                    <th className="py-3 px-4 font-medium">Size</th>
                    <th className="py-3 px-4 font-medium">US</th>
                    <th className="py-3 px-4 font-medium">Chest</th>
                    <th className="py-3 px-4 font-medium">Waist</th>
                    <th className="py-3 px-4 font-medium">Hip</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#d9d5cd]/70">
                  {SIZE_GUIDE_ROWS.map((row) => (
                    <tr key={row.size}>
                      <td className="py-3 px-4 font-medium text-[#1c1c1a]">
                        {row.size}
                      </td>
                      <td className="py-3 px-4 text-[#6e6b65]">{row.us}</td>
                      <td className="py-3 px-4 text-[#6e6b65]">{row.chest}</td>
                      <td className="py-3 px-4 text-[#6e6b65]">{row.waist}</td>
                      <td className="py-3 px-4 text-[#6e6b65]">{row.hip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
