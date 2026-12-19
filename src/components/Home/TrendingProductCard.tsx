
import Link from "next/link";
import { PublicProduct } from "@/services/product.service";

interface TrendingProductCardProps {
  product: PublicProduct;
  featured?: boolean;
}

const TrendingProductCard = ({
  product,
  featured = false,
}: TrendingProductCardProps) => {
  const sellingPrice = product.discountPrice ?? product.regularPrice;

  return (
    <div
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#151522] transition-all duration-300 hover:border-[#8B5CF6]/40 hover:shadow-lg hover:shadow-purple-950/20 ${
        featured ? "md:flex-row" : ""
      }`}
    >
      {/* Product Image */}
      <div
        className={`relative w-full shrink-0 overflow-hidden bg-[#0B0B12] ${
          featured
            ? "aspect-[16/9] md:aspect-auto md:min-h-[300px] md:w-[45%]"
            : "aspect-[16/9]"
        }`}
      >
        <img
          src={product.thumbnail}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {featured && (
          <span className="absolute left-4 top-4 rounded-lg bg-[#8B5CF6] px-3 py-1.5 text-xs font-bold text-white shadow-lg">
            #1 BEST SELLER
          </span>
        )}
      </div>

      {/* Product Information */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-lg bg-[#2D1B69]/50 px-3 py-1.5 text-xs font-medium text-[#C4B5FD]">
            {product.category}
          </span>

          <span className="flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA]">
            <span className="text-[#8B5CF6]">↗</span>
            {product.totalSales ?? 0} sales
          </span>
        </div>

        <h3
          className={`mt-4 font-semibold text-white transition-colors group-hover:text-[#C4B5FD] ${
            featured ? "text-xl sm:text-2xl" : "text-lg"
          }`}
        >
          {product.name}
        </h3>

        {product.seller?.name && (
          <p className="mt-2 text-sm text-[#A1A1AA]">
            By {product.seller.name}
          </p>
        )}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-white">
              ${sellingPrice}
            </span>

            {product.discountPrice != null &&
              product.discountPrice < product.regularPrice && (
                <span className="text-sm text-[#71717A] line-through">
                  ${product.regularPrice}
                </span>
              )}
          </div>

          <Link
            href={`/explore-product/${product._id}`}
            className="rounded-lg bg-[#8B5CF6] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#7C3AED]"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TrendingProductCard;
