
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import TrendingProductCard from "./TrendingProductCard";
import {
  getPublicProducts,
  PublicProduct,
} from "@/services/product.service";

const TrendingProducts = () => {
  const [products, setProducts] = useState<PublicProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrendingProducts = async () => {
      try {
        const response = await getPublicProducts({
          page: 1,
          limit: 3,
          sort: "popular",
        });

        setProducts(response.products);
      } catch (error) {
        console.error("Failed to fetch trending products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTrendingProducts();
  }, []);

  if (loading) {
    return (
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-5 text-center text-[#A1A1AA]">
          Loading trending products...
        </div>
      </section>
    );
  }

  if (products.length === 0) {
    return null;
  }

  const [topProduct, ...otherProducts] = products;

  
return (
  <section className="bg-[#0B0B12] py-14 sm:py-16 lg:py-20">
    <div className="mx-auto max-w-7xl px-5">
      {/* Heading */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
        <div>
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/20 bg-[#2D1B69]/30 px-3 py-1.5 text-xs font-medium text-[#C4B5FD]">
            <span className="h-2 w-2 rounded-full bg-[#8B5CF6]" />
            POPULAR ON PIXELMART
          </span>

          <h2 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            Trending Products
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-6 text-[#A1A1AA] sm:text-base">
            Explore digital products loved by customers and ranked by actual
            purchases.
          </p>
        </div>

        <Link
          href="/explore-product"
          className="w-fit text-sm font-semibold text-[#C4B5FD] transition hover:text-white"
        >
          Explore All Products →
        </Link>
      </div>

      {/* Products */}
      <div className="space-y-5">
        <TrendingProductCard product={topProduct} featured />

        {otherProducts.length > 0 && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {otherProducts.map((product, index) => (
              <TrendingProductCard
                key={product._id}
                product={product}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  </section>
);

};

export default TrendingProducts;
