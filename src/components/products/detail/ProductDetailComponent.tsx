"use client";

import { use, useState } from "react";
import {
  Star,
  Truck,
  ShieldCheck,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";

type Product = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  thumbnail: string;
  images?: string[];
  reviews?: unknown[];
};

const SIZES = ["XS", "S", "M", "L", "XL"];

const DETAILS = [
  ["Material", "100% Premium Denim"],
  ["Style", "Puffer Jacket"],
  ["Season", "All Season"],
  ["Care", "Machine Washable"],
  ["Origin", "Made in Italy"],
  ["Fit", "Regular Fit"],
];

export function ProductDetailComponent({
  product,
  inModal = false,
}: {
  product: Promise<Product>;
  n?: number;
  inModal?: boolean;
}) {
  const p = use(product);
  const [size, setSize] = useState("M");

  // Hard navigation: bypasses the intercepting route and loads the real page
  const openFullPage = () => {
    window.location.assign(`/product/${p.id}`);
  };

  // Click anywhere in the modal, except on buttons (sizes, Buy Now, etc.)
  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!inModal) return;
    if ((e.target as HTMLElement).closest("button, a")) return;
    openFullPage();
  };

  const discounted = p.price * (1 - p.discountPercentage / 100);
  const reviewCount = p.reviews?.length ?? 0;
  const inStock = p.stock > 0;

  return (
    <div
      onClick={handleContainerClick}
      className={`group/modal grid md:grid-cols-2 ${
        inModal ? "cursor-pointer" : ""
      }`}
    >
      {/* Image */}
      <div className="relative flex items-center justify-center bg-gradient-to-br from-neutral-100 via-neutral-50 to-neutral-200 p-8 md:min-h-[560px]">
        <span className="absolute left-5 top-5 rounded-full bg-white/80 px-3 py-1 text-xs font-medium capitalize text-neutral-700 shadow-sm backdrop-blur">
          {p.category}
        </span>
        {p.discountPercentage > 0 && (
          <span className="absolute right-14 top-5 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white shadow-sm md:right-5">
            -{Math.round(p.discountPercentage)}%
          </span>
        )}
        <img
          src={p.images?.[0] ?? p.thumbnail}
          alt={p.title}
          className="max-h-[340px] w-full object-contain drop-shadow-2xl transition-transform duration-500 group-hover/modal:scale-105"
        />
        {inModal && (
          <span className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-neutral-900/80 px-4 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur transition group-hover/modal:opacity-100">
            Click to view full details
          </span>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-col gap-5 p-6 md:p-10">
        <div className="space-y-2">
          {p.brand && (
            <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
              {p.brand}
            </p>
          )}
          <h1
            className={`text-3xl font-bold leading-tight tracking-tight text-neutral-900 ${
              inModal ? "group-hover/modal:underline" : ""
            }`}
          >
            {p.title}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star
                key={i}
                className={`size-4 ${
                  i <= Math.round(p.rating)
                    ? "fill-amber-400 text-amber-400"
                    : "fill-neutral-200 text-neutral-200"
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-neutral-500">
            {p.rating.toFixed(1)} · {reviewCount} reviews
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
              inStock
                ? "bg-emerald-50 text-emerald-700"
                : "bg-red-50 text-red-600"
            }`}
          >
            <CheckCircle2 className="size-3.5" />
            {inStock ? "In stock" : "Out of stock"}
          </span>
        </div>

        <div className="flex items-baseline gap-3">
          <span className="text-4xl font-bold text-neutral-900">
            ${discounted.toFixed(2)}
          </span>
          {p.discountPercentage > 0 && (
            <span className="text-lg text-neutral-400 line-through">
              ${p.price.toFixed(2)}
            </span>
          )}
        </div>

        <p className="text-sm leading-relaxed text-neutral-600">
          {p.description}
        </p>

        {/* Size */}
        <div className="space-y-2">
          <p className="text-sm font-semibold text-neutral-900">Select size</p>
          <div className="flex gap-2">
            {SIZES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                className={`h-10 min-w-12 cursor-pointer rounded-xl border px-3 text-sm font-medium transition ${
                  size === s
                    ? "border-neutral-900 bg-neutral-900 text-white shadow-md"
                    : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          disabled={!inStock}
          className="h-12 w-full rounded-xl bg-neutral-900 text-sm font-semibold text-white shadow-lg transition hover:bg-neutral-800 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
        >
          Buy Now
        </button>

        {/* Perks */}
        <div className="grid grid-cols-3 gap-2 text-center text-xs text-neutral-500">
          <div className="flex flex-col items-center gap-1 rounded-xl bg-neutral-50 p-3">
            <Truck className="size-4 text-neutral-700" /> Free shipping
          </div>
          <div className="flex flex-col items-center gap-1 rounded-xl bg-neutral-50 p-3">
            <RotateCcw className="size-4 text-neutral-700" /> 30-day returns
          </div>
          <div className="flex flex-col items-center gap-1 rounded-xl bg-neutral-50 p-3">
            <ShieldCheck className="size-4 text-neutral-700" /> 1-year warranty
          </div>
        </div>

        {/* Product details */}
        <div className="space-y-1">
          <h2 className="mb-2 text-sm font-semibold text-neutral-900">
            Product details
          </h2>
          <dl className="divide-y divide-neutral-100 text-sm">
            {DETAILS.map(([k, v]) => (
              <div key={k} className="flex justify-between py-2.5">
                <dt className="text-neutral-500">{k}</dt>
                <dd className="font-medium text-neutral-900">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
