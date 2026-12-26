"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  GitCompareArrows,
  ShoppingBag,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { PublicShell } from "@/components/layout/PublicShell";
import {
  Badge,
  Button,
  Card,
  EmptyState,
  PageLoader,
} from "@/components/ui/primitives";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useCompare } from "@/context/CompareContext";
import { apiFetch, ApiError } from "@/lib/api";
import { MAX_COMPARE_ITEMS } from "@/lib/compare";
import { formatCurrency } from "@/lib/utils";
import type { Product } from "@/types";

interface ProductResponse {
  success: boolean;
  data: {
    product: Product;
  };
}

export default function ComparePage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const { addItem } = useCart();
  const { ids, count, removeCompare, clearCompare } = useCompare();
  const [products, setProducts] = useState<Record<string, Product>>({});
  const [unavailable, setUnavailable] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  const idsKey = useMemo(() => ids.join(","), [ids]);

  useEffect(() => {
    let cancelled = false;

    const loadProducts = async () => {
      setLoading(true);
      const results = await Promise.allSettled(
        ids.map((id) => apiFetch<ProductResponse>(`/api/products/${id}`))
      );
      if (cancelled) return;

      const nextProducts: Record<string, Product> = {};
      const nextUnavailable: Record<string, string> = {};

      results.forEach((result, index) => {
        const id = ids[index];
        if (!id) return;
        if (result.status === "fulfilled" && result.value?.data?.product) {
          nextProducts[id] = result.value.data.product;
        } else {
          nextUnavailable[id] =
            result.status === "rejected" && result.reason instanceof ApiError
              ? result.reason.message
              : "This product is no longer available.";
        }
      });

      setProducts(nextProducts);
      setUnavailable(nextUnavailable);
      setLoading(false);
    };

    if (ids.length === 0) {
      Promise.resolve().then(() => {
        if (cancelled) return;
        setProducts({});
        setUnavailable({});
        setLoading(false);
      });
      return () => {
        cancelled = true;
      };
    }

    void loadProducts();
    return () => {
      cancelled = true;
    };
  }, [ids, idsKey]);

  const orderedIds = ids.slice(0, MAX_COMPARE_ITEMS);

  const handleAddToCart = (product: Product) => {
    if (!isAuthenticated || !user) {
      toast.info("Please log in to add products to your cart.");
      router.push(
        `/login?redirect=${encodeURIComponent(`/products/${product._id}`)}`
      );
      return;
    }
    if (user.role !== "buyer") {
      toast.error("Only Buyer accounts can add items to cart.");
      return;
    }
    addItem(product);
    toast.success(`Added "${product.title}" to your cart.`);
  };

  return (
    <PublicShell>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600">
              <GitCompareArrows className="h-4 w-4" />
              Comparison Workspace
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950">
              Compare Products Side by Side
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Review pricing, file format, size, seller, and customer ratings for
              up to {MAX_COMPARE_ITEMS} products before you buy.
            </p>
          </div>
          {count > 0 && (
            <Button type="button" variant="outline" onClick={clearCompare}>
              <Trash2 className="h-4 w-4" />
              Clear All
            </Button>
          )}
        </div>

        {loading ? (
          <div className="mt-8">
            <PageLoader label="Loading comparison..." />
          </div>
        ) : orderedIds.length === 0 ? (
          <div className="mt-8">
            <EmptyState
              icon={<GitCompareArrows className="h-6 w-6" />}
              title="No products selected"
              description="Use the compare button on any product card or product page to add up to four items here."
              action={
                <Link
                  href="/products"
                  className="inline-flex h-10 items-center justify-center rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white transition hover:bg-indigo-700"
                >
                  Browse Products
                </Link>
              }
            />
          </div>
        ) : (
          <Card className="mt-8 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-stone-200 bg-stone-50">
                    <th className="w-44 px-5 py-4 align-top text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Product
                    </th>
                    {orderedIds.map((id) => {
                      const product = products[id];
                      return (
                        <th
                          key={id}
                          scope="col"
                          className="min-w-[210px] border-l border-stone-200 px-5 py-4 align-top"
                        >
                          {product ? (
                            <div className="space-y-3">
                              <Link
                                href={`/products/${product._id}`}
                                className="block h-32 w-full overflow-hidden rounded-xl bg-stone-100"
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={product.thumbnailUrl}
                                  alt={product.title}
                                  loading="lazy"
                                  decoding="async"
                                  className="h-full w-full object-cover"
                                />
                              </Link>
                              <div>
                                <Badge variant="indigo" className="mb-1.5">
                                  {product.categoryName}
                                </Badge>
                                <Link
                                  href={`/products/${product._id}`}
                                  className="line-clamp-2 font-bold text-slate-950 hover:text-indigo-600"
                                >
                                  {product.title}
                                </Link>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeCompare(product._id)}
                                aria-label={`Remove ${product.title} from comparison`}
                                className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
                              >
                                <X className="h-3.5 w-3.5" />
                                Remove
                              </button>
                            </div>
                          ) : (
                            <div className="space-y-3">
                              <div className="flex h-32 w-full items-center justify-center rounded-xl bg-stone-100 text-xs text-slate-500">
                                Unavailable
                              </div>
                              <p className="text-xs text-slate-600">
                                {unavailable[id] ||
                                  "This product could not be loaded."}
                              </p>
                              <button
                                type="button"
                                onClick={() => removeCompare(id)}
                                aria-label="Remove unavailable product from comparison"
                                className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
                              >
                                <X className="h-3.5 w-3.5" />
                                Remove
                              </button>
                            </div>
                          )}
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  <CompareRow
                    label="Price"
                    ids={orderedIds}
                    products={products}
                    render={(product) => (
                      <div>
                        <span className="text-lg font-extrabold text-slate-950">
                          {formatCurrency(product.effectivePrice)}
                        </span>
                        {typeof product.discountPrice === "number" &&
                          product.discountPrice > 0 &&
                          product.discountPrice < product.regularPrice && (
                            <span className="ml-2 text-xs text-slate-400 line-through">
                              {formatCurrency(product.regularPrice)}
                            </span>
                          )}
                      </div>
                    )}
                  />
                  <CompareRow
                    label="File Format"
                    ids={orderedIds}
                    products={products}
                    render={(product) => (
                      <Badge variant="slate">{product.fileType}</Badge>
                    )}
                  />
                  <CompareRow
                    label="File Size"
                    ids={orderedIds}
                    products={products}
                    render={(product) => (
                      <span className="text-slate-700">{product.fileSizeLabel}</span>
                    )}
                  />
                  <CompareRow
                    label="Seller"
                    ids={orderedIds}
                    products={products}
                    render={(product) => (
                      <Link
                        href={`/creators/${product.sellerId}`}
                        className="font-semibold text-indigo-700 hover:underline"
                      >
                        {product.sellerName}
                      </Link>
                    )}
                  />
                  <CompareRow
                    label="Rating"
                    ids={orderedIds}
                    products={products}
                    render={(product) => (
                      <span className="inline-flex items-center gap-1.5 font-semibold text-amber-600">
                        <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                        {product.averageRating > 0
                          ? product.averageRating.toFixed(1)
                          : "New"}
                        <span className="font-normal text-slate-500">
                          ({product.reviewCount})
                        </span>
                      </span>
                    )}
                  />
                  <CompareRow
                    label="Sales"
                    ids={orderedIds}
                    products={products}
                    render={(product) => (
                      <span className="text-slate-700">
                        {product.totalSales} sold
                      </span>
                    )}
                  />
                  <CompareRow
                    label="Description"
                    ids={orderedIds}
                    products={products}
                    render={(product) => (
                      <p className="text-xs leading-relaxed text-slate-600">
                        {product.shortDescription}
                      </p>
                    )}
                  />
                  <CompareRow
                    label="Tags"
                    ids={orderedIds}
                    products={products}
                    render={(product) =>
                      product.tags.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5">
                          {product.tags.slice(0, 5).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="text-xs text-slate-500">No tags</span>
                      )
                    }
                  />
                  <CompareRow
                    label="Actions"
                    ids={orderedIds}
                    products={products}
                    render={(product) => (
                      <div className="flex flex-col gap-2">
                        <Link
                          href={`/products/${product._id}`}
                          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3 text-xs font-semibold text-white transition hover:bg-indigo-700"
                        >
                          View Details
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => handleAddToCart(product)}
                        >
                          <ShoppingBag className="h-3.5 w-3.5" />
                          Add to Cart
                        </Button>
                      </div>
                    )}
                  />
                </tbody>
              </table>
            </div>
          </Card>
        )}

      </div>
    </PublicShell>
  );
}

function CompareRow({
  label,
  ids,
  products,
  render,
}: {
  label: string;
  ids: string[];
  products: Record<string, Product>;
  render: (product: Product) => ReactNode;
}) {
  return (
    <tr className="align-top">
      <th
        scope="row"
        className="bg-stone-50/60 px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500"
      >
        {label}
      </th>
      {ids.map((id) => (
        <td key={id} className="border-l border-stone-200 px-5 py-4">
          {products[id] ? (
            render(products[id])
          ) : (
            <span className="text-xs text-slate-400">Not available</span>
          )}
        </td>
      ))}
    </tr>
  );
}
