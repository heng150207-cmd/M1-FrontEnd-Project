"use client";
import Link from "next/link";
import React, { use, useState } from "react";
import { ProductCardComponent } from "./ProductCardComponent";
import { ProductResponeType } from "@/lib/products/product-type";

const PAGE_SIZE = 10;
const MAX_VISIBLE_PAGES = 5;

export default function ProductCardListComponent({
  product,
}: {
  product: Promise<ProductResponeType[]>;
}) {
  const products = use(product);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(products.length / PAGE_SIZE));
  const start = (currentPage - 1) * PAGE_SIZE;
  const visibleProducts = products.slice(start, start + PAGE_SIZE);

  // Show up to 5 page numbers, centered on the current page
  let firstPage = Math.max(1, currentPage - Math.floor(MAX_VISIBLE_PAGES / 2));
  const lastPage = Math.min(totalPages, firstPage + MAX_VISIBLE_PAGES - 1);
  firstPage = Math.max(1, lastPage - MAX_VISIBLE_PAGES + 1);
  const pageNumbers = Array.from(
    { length: lastPage - firstPage + 1 },
    (_, i) => firstPage + i,
  );

  const goToPage = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <section className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 p-8 mx-auto">
        {visibleProducts.map(
          ({ title, images, description, price, id, category }) => (
            <Link href={`/product/${id}`} key={id}>
              <ProductCardComponent
                images={images}
                title={title}
                description={description}
                price={price}
                category={category}
                products={[]}              
              />
            </Link>
          ),
        )}
      </section>

      {totalPages > 1 && (
        <nav
          aria-label="Pagination"
          className="mx-auto mb-12 flex w-fit items-center gap-2 rounded-xl bg-white px-4 py-3 shadow-md"
        >
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-1.5 text-sm font-semibold transition-colors hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-inherit"
          >
            ← Previous
          </button>

          {pageNumbers.map((page) => (
            <button
              key={page}
              onClick={() => goToPage(page)}
              aria-current={page === currentPage ? "page" : undefined}
              className={
                page === currentPage
                  ? "min-w-9 rounded bg-red-500 px-3 py-1.5 text-sm font-semibold text-white"
                  : "min-w-9 rounded px-3 py-1.5 text-sm font-semibold transition-colors hover:bg-gray-100"
              }
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="rounded bg-gray-100 px-3 py-1.5 text-sm font-semibold transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-gray-100"
          >
            Next →
          </button>
        </nav>
      )}
    </>
  );
}
