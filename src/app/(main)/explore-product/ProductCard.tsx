"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { PublicProduct } from "@/services/product.service";

const MotionLink = motion.create(Link);

interface ProductCardProps {
  product: PublicProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  const hasDiscount =
    product.discountPrice != null &&
    product.discountPrice < product.regularPrice;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className="group overflow-hidden rounded-xl border border-white/10 bg-[#151522] transition-colors hover:border-purple-500/50"
    >
      {/* Product Thumbnail */}
      <div className="aspect-[5/4] overflow-hidden bg-[#202030]">
        <img
          src={product.thumbnail}
          alt={product.name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      {/* Product Information */}
      <div className="flex flex-col gap-3 p-4">
        <div>
          <p className="mb-1 text-xs text-purple-400">{product.category}</p>

          <h3 className="line-clamp-1 font-semibold text-white">
            {product.name}
          </h3>

          <p className="mt-1 line-clamp-2 text-sm text-gray-400">
            {product.shortDescription}
          </p>
        </div>

        <div className="flex items-center justify-between text-xs text-gray-400">
          <Link
            href={`/seller/${product.sellerId}`}
            className="text-gray-400 transition hover:text-purple-400"
          >
            {product.seller?.name || "Unknown Seller"}
          </Link>
          <span>{product.fileType}</span>
        </div>

        {/* Price */}
        <div className="flex min-h-7 items-center gap-2">
          {hasDiscount ? (
            <>
              <span className="font-bold text-white">
                ${product.discountPrice!.toFixed(2)}
              </span>

              <span className="text-sm text-gray-500 line-through">
                ${product.regularPrice.toFixed(2)}
              </span>
            </>
          ) : (
            <span className="font-bold text-white">
              ${product.regularPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Rating */}
        <p className="text-xs text-gray-400">
          {product.totalReviews && product.totalReviews > 0 ? (
            <>
              <span className="text-yellow-400">★</span>{" "}
              <span className="font-medium text-white">
                {(product.averageRating ?? 0).toFixed(1)}
              </span>{" "}
              <span className="text-gray-500">
                ({product.totalReviews}{" "}
                {product.totalReviews === 1 ? "review" : "reviews"})
              </span>
            </>
          ) : (
            <span className="text-gray-500">Not rated yet</span>
          )}
        </p>

        <MotionLink
          href={`/explore-product/${product._id}`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="rounded-lg bg-purple-600 px-4 py-2 text-center text-sm font-medium text-white transition-colors hover:bg-purple-700"
        >
          View Details
        </MotionLink>
      </div>
    </motion.div>
  );
}
