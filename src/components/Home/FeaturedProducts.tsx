
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";
import FeaturedProductCard from "./FeaturedProductCard";
import {
  getPublicProducts,
  type PublicProduct,
} from "@/services/product.service";

const FeaturedProducts = () => {
  const [products, setProducts] = useState<PublicProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const response = await getPublicProducts({
          page: 1,
          limit: 6,
          sort: "newest",
        });

        setProducts(response.products);
      } catch (error) {
        console.error("Failed to fetch featured products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  return (
    <section className="bg-[#0B0B12] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5">
        {/* Section Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#A78BFA]">
              ✦ Handpicked for you
            </p>

            <h2 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
              Featured Products
            </h2>

            <p className="mt-2 text-sm text-[#A1A1AA] sm:text-base">
              Discover premium digital resources from talented creators.
            </p>
          </div>

          <Link
            href="/explore-product"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#C4B5FD] transition hover:text-white"
          >
            Explore All Products
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="flex min-h-60 items-center justify-center">
            <Loader2 className="animate-spin text-[#8B5CF6]" size={32} />
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-xl border border-white/[0.08] bg-[#151522] py-16 text-center">
            <p className="text-[#A1A1AA]">
              No featured products available yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {products.map((product) => (
              <FeaturedProductCard
                key={product._id}
                product={product}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;
