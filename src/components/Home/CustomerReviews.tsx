
"use client";

import { useEffect, useState } from "react";
import {
  getLatestPublicReviews,
  getOverallRatingSummary,
  type BuyerReview,
  type RatingSummary,
} from "@/services/review.service";

const CustomerReviews = () => {
  const [reviews, setReviews] = useState<BuyerReview[]>([]);
  const [summary, setSummary] = useState<RatingSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const [reviewData, summaryData] = await Promise.all([
          getLatestPublicReviews(),
          getOverallRatingSummary(),
        ]);

        setReviews(reviewData);
        setSummary(summaryData);
      } catch (error) {
        console.error("Failed to load customer reviews:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span
        key={index}
        className={
          index < rating ? "text-yellow-400" : "text-gray-600"
        }
      >
        ★
      </span>
    ));
  };

  return (
    <section className="bg-[#0B0B12] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5">
        {/* Heading */}
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#A78BFA]">
            Customer Feedback
          </p>

          <h2 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            What Our Customers Say
          </h2>

          <p className="mt-3 text-sm text-[#A1A1AA] sm:text-base">
            Real experiences from the PixelMart community.
          </p>
        </div>

        {loading ? (
          <div className="py-16 text-center text-[#A1A1AA]">
            Loading customer reviews...
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">

            {/* Rating Summary */}
            <div className="h-fit rounded-2xl border border-white/[0.08] bg-[#151522] p-6">
              <h3 className="text-lg font-semibold text-white">
                Overall Rating
              </h3>

              <div className="mt-5 flex items-center gap-3">
                <span className="text-5xl font-bold text-white">
                  {summary?.averageRating.toFixed(1) ?? "0.0"}
                </span>

                <div>
                  <div className="text-lg">
                    {renderStars(Math.round(summary?.averageRating ?? 0))}
                  </div>

                  <p className="mt-1 text-xs text-[#A1A1AA]">
                    {summary?.totalReviews ?? 0} customer reviews
                  </p>
                </div>
              </div>

              <div className="mt-7 space-y-4">
                {[5, 4, 3, 2, 1].map((rating) => {
                  const count =
                    summary?.ratingDistribution[String(rating)] ?? 0;

                  const percentage =
                    summary && summary.totalReviews > 0
                      ? (count / summary.totalReviews) * 100
                      : 0;

                  return (
                    <div
                      key={rating}
                      className="flex items-center gap-3"
                    >
                      <span className="w-8 text-sm text-[#A1A1AA]">
                        {rating} ★
                      </span>

                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#292938]">
                        <div
                          className="h-full rounded-full bg-[#8B5CF6]"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>

                      <span className="w-7 text-right text-xs text-[#A1A1AA]">
                        {count}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Review Cards */}
            <div>
              {reviews.length > 0 ? (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {reviews.map((review) => (
                    <div
                      key={review._id}
                      className="rounded-2xl border border-white/[0.08] bg-[#151522] p-5 transition hover:border-[#8B5CF6]/40"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="truncate font-semibold text-white">
                          {review.buyer?.name || "Customer"}
                        </h3>

                        <div className="shrink-0 text-sm">
                          {renderStars(review.rating)}
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-6 text-[#A1A1AA]">
                        {review.comment}
                      </p>

                      <div className="mt-5 border-t border-white/[0.08] pt-4">
                        <p className="text-xs text-[#71717A]">
                          Purchased Product
                        </p>

                        <p className="mt-1 truncate text-sm font-medium text-[#C4B5FD]">
                          {review.product?.name || "Digital Product"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex min-h-60 items-center justify-center rounded-2xl border border-white/[0.08] bg-[#151522] p-6 text-center">
                  <div>
                    <h3 className="font-semibold text-white">
                      No Reviews Yet
                    </h3>
                    <p className="mt-2 text-sm text-[#A1A1AA]">
                      Customer reviews will appear here once buyers share
                      their experiences.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default CustomerReviews;
