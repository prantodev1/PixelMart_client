"use client";

import Link from "next/link";
import { Heart, PackageSearch } from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { ProductCard } from "@/components/marketplace/ProductCard";
import { Button, Card, EmptyState } from "@/components/ui/primitives";
import { useWishlist } from "@/context/WishlistContext";
import { formatCurrency } from "@/lib/utils";

export default function BuyerSavedItemsPage() {
  const { entries, count, loading } = useWishlist();
  const totalValue = entries.reduce((sum, entry) => sum + entry.product.effectivePrice, 0);

  return (
    <DashboardShell
      role="buyer"
      title="Saved Items"
      subtitle="Keep track of products you want to revisit before buying."
    >
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-950">
            <Heart className="h-5 w-5 text-rose-600" />
            Your Saved Products
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {count > 0
              ? `${count} saved ${count === 1 ? "item" : "items"} · ${formatCurrency(totalValue)} at current prices`
              : "Tap the heart on any product card to save it here."}
          </p>
        </div>
        <Link href="/products">
          <Button variant="outline">
            <PackageSearch className="h-4 w-4" />
            Browse Marketplace
          </Button>
        </Link>
      </div>

      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-80 animate-pulse rounded-2xl bg-stone-200" />
          ))}
        </div>
      ) : entries.length === 0 ? (
        <Card className="p-6">
          <EmptyState
            icon={<Heart className="h-6 w-6" />}
            title="No saved items yet"
            description="Save digital products while browsing so you can compare them and complete your purchase later."
            action={
              <Link href="/products">
                <Button variant="primary">Explore Products</Button>
              </Link>
            }
          />
        </Card>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {entries.map((entry) => (
            <ProductCard key={entry.product._id} product={entry.product} />
          ))}
        </div>
      )}
    </DashboardShell>
  );
}
