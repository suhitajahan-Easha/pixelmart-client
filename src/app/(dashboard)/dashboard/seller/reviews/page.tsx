
"use client";

import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";
import { getSellerReviews, type BuyerReview } from "@/services/review.service";

export default function SellerReviewsPage() {
  const { data: session } = useSession();

  const [reviews, setReviews] = useState<BuyerReview[]>([]);
  const [productId, setProductId] = useState("");
  const [rating, setRating] = useState("");
  const [loading, setLoading] = useState(true);

  const sellerId = session?.user?.id;

  useEffect(() => {
    if (!sellerId) return;

    const loadReviews = async () => {
      try {
        setLoading(true);

        const data = await getSellerReviews(sellerId, {
          productId: productId || undefined,
          rating: rating ? Number(rating) : undefined,
        });

        setReviews(data);
      } catch (error) {
        console.error("Failed to load seller reviews:", error);
      } finally {
        setLoading(false);
      }
    };

    loadReviews();
  }, [sellerId, productId, rating]);

  const products = Array.from(
    new Map(
      reviews.map((review) => [
        review.productId,
        review.product,
      ])
    ).entries()
  );

  return (
    <div className="min-h-screen bg-[#0B0B12] p-5 text-white sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Customer Reviews</h1>
          <p className="mt-2 text-sm text-[#A1A1AA]">
            Reviews received on your products.
          </p>
        </div>

        <div className="grid gap-4 rounded-xl border border-white/[0.08] bg-[#151522] p-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm text-[#A1A1AA]">
              Filter by Product
            </label>
            <select
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#0B0B12] p-3 text-sm outline-none focus:border-[#8B5CF6]"
            >
              <option value="">All Products</option>
              {products.map(([id, product]) => (
                <option key={id} value={id}>
                  {product?.name || "Product"}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm text-[#A1A1AA]">
              Filter by Rating
            </label>
            <select
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#0B0B12] p-3 text-sm outline-none focus:border-[#8B5CF6]"
            >
              <option value="">All Ratings</option>
              {[5, 4, 3, 2, 1].map((value) => (
                <option key={value} value={value}>
                  {value} Stars
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-5">
          <p className="text-sm text-[#A1A1AA]">Total Reviews</p>
          <p className="mt-2 text-3xl font-bold">{reviews.length}</p>
        </div>

        {loading ? (
          <p className="py-12 text-center text-[#A1A1AA]">Loading reviews...</p>
        ) : reviews.length === 0 ? (
          <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-12 text-center">
            <h2 className="font-semibold">No reviews found</h2>
            <p className="mt-2 text-sm text-[#A1A1AA]">
              Customer reviews for your products will appear here.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {reviews.map((review) => (
              <div
                key={review._id}
                className="rounded-xl border border-white/[0.08] bg-[#151522] p-5"
              >
                <div className="flex items-center gap-4">
                  {review.product?.thumbnail && (
                    <img
                      src={review.product.thumbnail}
                      alt={review.product.name}
                      className="h-16 w-16 rounded-lg object-cover"
                    />
                  )}

                  <div className="min-w-0">
                    <h2 className="font-semibold">
                      {review.product?.name || "Product"}
                    </h2>
                    <p className="mt-1 text-sm text-[#A1A1AA]">
                      By {review.buyer?.name || "Customer"}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-lg text-yellow-400">
                  {"★".repeat(review.rating)}
                  <span className="text-[#71717A]">
                    {"☆".repeat(5 - review.rating)}
                  </span>
                </p>

                <p className="mt-3 text-sm leading-6 text-[#A1A1AA]">
                  {review.comment}
                </p>

                <p className="mt-4 text-xs text-[#71717A]">
                  {new Date(review.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
