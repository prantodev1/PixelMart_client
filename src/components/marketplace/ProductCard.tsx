"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, GitCompareArrows, Heart, Star } from "lucide-react";
import { Badge } from "@/components/ui/primitives";
import { useCompare } from "@/context/CompareContext";
import { useWishlist } from "@/context/WishlistContext";
import { cn, formatCurrency } from "@/lib/utils";
import type { Product } from "@/types";

export function ProductCard({ product }: { product: Product }) {
  const { isSaved, isPending, toggleWishlist } = useWishlist();
  const { isComparing, toggleCompare } = useCompare();
  const saved = isSaved(product._id);
  const comparing = isComparing(product._id);
  const saving = isPending(product._id);
  const hasDiscount =
    typeof product.discountPrice === "number" &&
    product.discountPrice > 0 &&
    product.discountPrice < product.regularPrice;

  const discountPercent = hasDiscount
    ? Math.round(
        ((product.regularPrice - product.discountPrice!) / product.regularPrice) * 100
      )
    : 0;

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs transition-shadow hover:shadow-md"
    >
      <Link href={`/products/${product._id}`} className="relative block aspect-[16/10] w-full overflow-hidden bg-stone-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.thumbnailUrl}
          alt={product.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          <Badge variant="slate" className="bg-slate-950/85 backdrop-blur-xs">
            {product.fileType}
          </Badge>
          {hasDiscount && (
            <Badge variant="emerald">-{discountPercent}%</Badge>
          )}
        </div>
      </Link>

      <button
        type="button"
        onClick={() => void toggleWishlist(product)}
        disabled={saving}
        aria-label={saved ? `Remove ${product.title} from saved items` : `Save ${product.title} for later`}
        aria-pressed={saved}
        title={saved ? "Remove from saved items" : "Save for later"}
        className={cn(
          "absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border shadow-sm backdrop-blur-xs transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 disabled:opacity-60",
          saved
            ? "border-rose-200 bg-rose-600 text-white hover:bg-rose-700"
            : "border-white/70 bg-white/90 text-slate-600 hover:bg-white hover:text-rose-600"
        )}
      >
        <Heart className={cn("h-4 w-4", saved && "fill-current")} />
      </button>

      <button
        type="button"
        onClick={() => toggleCompare(product._id, product.title)}
        aria-label={
          comparing
            ? `Remove ${product.title} from comparison`
            : `Add ${product.title} to comparison`
        }
        aria-pressed={comparing}
        title={comparing ? "Remove from comparison" : "Add to comparison"}
        className={cn(
          "absolute right-14 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border shadow-sm backdrop-blur-xs transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2",
          comparing
            ? "border-indigo-200 bg-indigo-600 text-white hover:bg-indigo-700"
            : "border-white/70 bg-white/90 text-slate-600 hover:bg-white hover:text-indigo-600"
        )}
      >
        <GitCompareArrows className="h-4 w-4" />
      </button>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="indigo" className="truncate max-w-[160px]">
            {product.categoryName}
          </Badge>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600">
            <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
            {product.averageRating > 0 ? product.averageRating.toFixed(1) : "New"}
          </span>
        </div>

        <Link href={`/products/${product._id}`} className="mt-3 block">
          <h3 className="line-clamp-1 text-base font-bold text-slate-950 transition-colors group-hover:text-indigo-600">
            {product.title}
          </h3>
        </Link>

        <p className="mt-1.5 line-clamp-2 flex-1 text-sm text-slate-600">
          {product.shortDescription}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-4">
          <div className="min-w-0">
            <p className="truncate text-xs text-slate-500">by {product.sellerName}</p>
            <div className="mt-0.5 flex items-baseline gap-2">
              <span className="text-lg font-extrabold text-slate-950">
                {formatCurrency(product.effectivePrice)}
              </span>
              {hasDiscount && (
                <span className="text-xs font-medium text-slate-400 line-through">
                  {formatCurrency(product.regularPrice)}
                </span>
              )}
            </div>
          </div>

          <Link
            href={`/products/${product._id}`}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-indigo-50 px-3.5 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-600 hover:text-white"
          >
            View Details
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
