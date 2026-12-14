import type { Metadata } from "next";
import React from "react";
import { notFound } from "next/navigation";
import {
  PRODUCTS,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/products";
import { PDP_BENEFITS } from "@/data/site";
import {
  BenefitCard,
  EyebrowPill,
  ModButton,
  NewsletterSection,
  ProductCard,
} from "@/components/UI";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { AccordionItem } from "@/components/AccordionItem";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Piece Not Found" };
  return {
    title: `${product.name} — ${product.category}`,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);

  return (
    <>
      {/* Main Product Section */}
      <section className="w-full bg-[#f3f1ec] pt-[36px] md:pt-[48px] pb-[88px] lg:pb-[120px]">
        <div className="mod-container">
          <ProductDetailClient product={product} />
        </div>
      </section>

      {/* Shipping & Returns 3-Card Row */}
      <section className="w-full bg-[#f3f1ec] mod-section-bottom">
        <div className="mod-container flex flex-col gap-10">
          <div className="flex flex-col items-start gap-4" data-reveal="y40">
            <EyebrowPill label="SHIPPING & RETURNS" variant="dark" />
            <h2 className="mod-display mod-h2 text-[#1c1c1a]">
              Made to Make Life Easier.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PDP_BENEFITS.map((item, idx) => (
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

      {/* The Details Split + 4 Accordions */}
      <section className="w-full bg-[#f3f1ec] mod-section-bottom">
        <div className="mod-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div
              className="lg:col-span-5 flex flex-col items-start gap-4"
              data-reveal="y40"
            >
              <EyebrowPill label="THE DETAILS" variant="dark" />
              <h2 className="mod-display mod-h2 text-[#1c1c1a] max-w-[420px]">
                Everything You Need to Know.
              </h2>
            </div>

            <div
              className="lg:col-span-7"
              data-reveal="y30"
              style={{ "--reveal-delay": "0.1s" } as React.CSSProperties}
            >
              <AccordionItem
                title="Description"
                content={product.description}
                defaultOpen
              />
              <AccordionItem
                title="Materials & Care"
                content={product.materialsAndCare}
              />
              <AccordionItem
                title="Size & Fit"
                content={product.sizeAndFit}
              />
              <AccordionItem
                title="Shipping & Returns"
                content={product.shippingAndReturns}
              />
            </div>
          </div>
        </div>
      </section>

      {/* You May Also Like — 4-Col Related Pieces */}
      <section className="w-full bg-[#f3f1ec] mod-section-bottom">
        <div className="mod-container flex flex-col gap-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="flex flex-col items-start gap-4" data-reveal="y40">
              <EyebrowPill label="YOU MAY ALSO LIKE" variant="dark" />
              <h2 className="mod-display mod-h2 text-[#1c1c1a]">
                Complete Your Look.
              </h2>
            </div>
            <div data-reveal="y30">
              <ModButton
                label="Shop All"
                href={product.gender === "men" ? "/men" : "/women"}
                variant="outline"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
