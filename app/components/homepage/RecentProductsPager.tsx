"use client";

import { useRef, useState } from "react";
import ProductCardWithProvider from "../products/ProductCardWithProvider";
import { Product } from "../../../types/Product";

// Home page themes grid with page numbers (like the original AYA Templates shop page)
export default function RecentProductsPager({ products, pageSize }: { products: Product[]; pageSize: number }) {
  const [page, setPage] = useState(1);
  const top = useRef<HTMLDivElement>(null);
  const totalPages = Math.ceil(products.length / pageSize);
  const start = (page - 1) * pageSize;
  const shown = products.slice(start, start + pageSize);

  const goTo = (p: number) => {
    setPage(p);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div ref={top} className="scroll-mt-4">
      <p className="text-sm text-[#555] mb-8 px-2">
        {totalPages > 1
          ? `Showing ${start + 1}–${start + shown.length} of ${products.length} results`
          : `Showing all ${products.length} results`}
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
        {shown.map((product) => (
          <ProductCardWithProvider key={product.ID} product={product} />
        ))}
      </div>

      {totalPages > 1 && (
        <nav className="mt-12 flex justify-center flex-wrap gap-2" aria-label="Pagination">
          {page > 1 && (
            <button onClick={() => goTo(page - 1)} className="px-3 py-1 rounded-md border bg-white text-[#555] border-[#ddd] hover:border-[var(--zen-green)]" aria-label="Previous page">
              ←
            </button>
          )}
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => goTo(i + 1)}
              aria-current={page === i + 1 ? "page" : undefined}
              className={`px-3 py-1 rounded-md border transition-all ${
                page === i + 1
                  ? "bg-[var(--zen-green)] border-[var(--zen-green-dark)] text-white"
                  : "bg-white text-[#555] border-[#ddd] hover:border-[var(--zen-green)]"
              }`}
            >
              {i + 1}
            </button>
          ))}
          {page < totalPages && (
            <button onClick={() => goTo(page + 1)} className="px-3 py-1 rounded-md border bg-white text-[#555] border-[#ddd] hover:border-[var(--zen-green)]" aria-label="Next page">
              →
            </button>
          )}
        </nav>
      )}
    </div>
  );
}
