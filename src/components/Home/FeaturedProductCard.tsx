
import Link from "next/link";
import { Star } from "lucide-react";
import type { PublicProduct } from "@/services/product.service";

interface FeaturedProductCardProps {
  product: PublicProduct;
}

const FeaturedProductCard = ({
  product,
}: FeaturedProductCardProps) => {
  const hasDiscount =
    product.discountPrice != null &&
    product.discountPrice < product.regularPrice;

  const price = hasDiscount
    ? product.discountPrice
    : product.regularPrice;

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-white/[0.08] bg-[#151522] p-3 transition hover:border-[#8B5CF6]/40 sm:flex-row">
      {/* Thumbnail */}
      <Link
        href={`/product/${product._id}`}
        className="h-40 w-full shrink-0 overflow-hidden rounded-lg bg-[#292637] sm:h-28 sm:w-28"
      >
        <img
          src={product.thumbnail}
          alt={product.name}
          className="h-full w-full object-cover transition duration-300 hover:scale-105"
        />
      </Link>

      {/* Product Information */}
      <div className="flex min-w-0 flex-1 flex-col">
        <p className="text-xs font-medium text-[#A78BFA]">
          {product.category}
        </p>

        <Link
          href={`/product/${product._id}`}
          className="mt-1 line-clamp-1 text-sm font-semibold text-white transition hover:text-[#C4B5FD]"
        >
          {product.name}
        </Link>

        <p className="mt-1 text-xs text-[#A1A1AA]">
          By {product.seller?.name || "Unknown Seller"}
        </p>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-1">
          <Star size={14} className="fill-yellow-400 text-yellow-400" />
          <span className="text-xs font-medium text-white">
            {product.rating != null
              ? product.rating.toFixed(1)
              : "No ratings"}
          </span>
        </div>

        {/* Price */}
        <div className="mt-3 flex items-center gap-2">
          <span className="text-sm font-bold text-[#C4B5FD]">
            ${price?.toFixed(2)}
          </span>

          {hasDiscount && (
            <span className="text-xs text-[#71717A] line-through">
              ${product.regularPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* View Details */}
        <Link
          href={`/explore-product/${product._id}`}
          className="mt-3 inline-flex items-center justify-center rounded-lg bg-[#8B5CF6] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#7C3AED]"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
};

export default FeaturedProductCard;
