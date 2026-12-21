
"use client";

import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";
import {
  getBuyerReviews,
  updateReview,
  deleteReview,
  type BuyerReview,
} from "@/services/review.service";

export default function BuyerReviewsPage() {
  const { data: session } = useSession();

  const [reviews, setReviews] = useState<BuyerReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedReview, setSelectedReview] = useState<BuyerReview | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [saving, setSaving] = useState(false);

  const buyerId = session?.user?.id;

  const loadReviews = async () => {
    if (!buyerId) return;

    try {
      setLoading(true);
      const data = await getBuyerReviews(buyerId);

      // Only show reviews that are currently visible.
      setReviews(data.filter((review) => review.status === "visible"));
    } catch (error) {
      console.error("Failed to load reviews:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (buyerId) loadReviews();
  }, [buyerId]);

  const handleEdit = (review: BuyerReview) => {
    setSelectedReview(review);
    setRating(review.rating);
    setComment(review.comment);
  };

  const handleUpdate = async () => {
    if (!selectedReview || !buyerId || !comment.trim()) return;

    try {
      setSaving(true);

      await updateReview(selectedReview._id, {
        buyerId,
        rating,
        comment: comment.trim(),
      });

      setSelectedReview(null);
      await loadReviews();
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to update review");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (reviewId: string) => {
    if (!buyerId) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this review?"
    );

    if (!confirmed) return;

    try {
      await deleteReview(reviewId, buyerId);
      await loadReviews();
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to delete review");
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[100vh] items-center justify-center bg-[#0B0B12] text-[#A1A1AA]">
        Loading reviews...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0B12] p-5 text-white sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">My Reviews</h1>
          <p className="mt-2 text-sm text-[#A1A1AA]">
            Manage the reviews you have submitted for purchased products.
          </p>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-5">
          <p className="text-sm text-[#A1A1AA]">Total Reviews</p>
          <p className="mt-2 text-3xl font-bold">{reviews.length}</p>
        </div>

        {reviews.length === 0 ? (
          <div className="rounded-xl border border-white/[0.08] bg-[#151522] px-5 py-16 text-center">
            <h2 className="text-lg font-semibold">No reviews yet</h2>
            <p className="mt-2 text-sm text-[#A1A1AA]">
              Your submitted product reviews will appear here.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {reviews.map((review) => (
              <div
                key={review._id}
                className="rounded-xl border border-white/[0.08] bg-[#151522] p-5"
              >
                <div className="flex gap-4">
                  {review.product?.thumbnail && (
                    <img
                      src={review.product.thumbnail}
                      alt={review.product.name}
                      className="h-20 w-20 rounded-lg object-cover"
                    />
                  )}

                  <div className="min-w-0 flex-1">
                    <h2 className="font-semibold">
                      {review.product?.name || "Product"}
                    </h2>

                    <p className="mt-1 text-sm text-[#71717A]">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </p>

                    <p className="mt-2 text-lg text-yellow-400">
                      {"★".repeat(review.rating)}
                      <span className="text-[#71717A]">
                        {"☆".repeat(5 - review.rating)}
                      </span>
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-6 text-[#A1A1AA]">
                  {review.comment}
                </p>

                <div className="mt-5 flex gap-3 border-t border-white/[0.08] pt-4">
                  <button
                    onClick={() => handleEdit(review)}
                    className="rounded-lg bg-[#2D1B69] px-4 py-2 text-sm font-medium text-[#C4B5FD] transition hover:bg-[#8B5CF6]"
                  >
                    Edit Review
                  </button>

                  <button
                    onClick={() => handleDelete(review._id)}
                    className="rounded-lg border border-red-500/30 px-4 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
                  >
                    Delete Review
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-lg rounded-xl border border-white/[0.08] bg-[#151522] p-6">
            <h2 className="text-xl font-bold">Edit Review</h2>

            <p className="mt-2 text-sm text-[#A1A1AA]">
              {selectedReview.product?.name || "Product"}
            </p>

            <label className="mt-6 block text-sm font-medium">
              Your Rating
            </label>

            <div className="mt-2 flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className={`text-3xl ${
                    star <= rating ? "text-yellow-400" : "text-[#71717A]"
                  }`}
                >
                  ★
                </button>
              ))}
            </div>

            <label className="mt-5 block text-sm font-medium">
              Your Comment
            </label>

            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
              className="mt-2 w-full rounded-lg border border-white/[0.1] bg-[#0B0B12] p-3 text-sm outline-none focus:border-[#8B5CF6]"
              placeholder="Write your review..."
            />

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setSelectedReview(null)}
                className="rounded-lg border border-white/10 px-4 py-2 text-sm"
                disabled={saving}
              >
                Cancel
              </button>

              <button
                onClick={handleUpdate}
                disabled={saving || !comment.trim()}
                className="rounded-lg bg-[#8B5CF6] px-5 py-2 text-sm font-semibold text-white hover:bg-[#7C3AED] disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
