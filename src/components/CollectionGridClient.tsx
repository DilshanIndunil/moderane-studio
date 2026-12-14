"use client";

import React, { useState } from "react";
import type { Product } from "@/data/products";
import { ProductCard, ModButton } from "./UI";

export function CollectionGridClient({ products }: { products: Product[] }) {
  const [visibleCount, setVisibleCount] = useState(8);
  const shown = products.slice(0, visibleCount);
  const hasMore = visibleCount < products.length;

  return (
    <div className="flex flex-col gap-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10">
        {shown.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>

      {hasMore && (
        <div className="flex justify-center pt-2">
          <ModButton
            label="Load More"
            variant="outline"
            onClick={() => setVisibleCount(products.length)}
          />
        </div>
      )}
    </div>
  );
}
