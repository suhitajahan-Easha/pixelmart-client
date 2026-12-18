
"use client";

import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";
import {
  getAllReviews,
  removeReview,
  type BuyerReview,
} from "@/services/review.service";

export default function AdminReviewsPage() {
  const { data: session } = useSession();

  const [reviews, setReviews] = useState<BuyerReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedReview, setSelectedReview] = useState<BuyerReview | null>(null);
  const [reason, setReason] = useState("");
  const [saving, setSaving] = useState(false);

  const adminId = session?.user?.id;

  const loadReviews = async () => {
    try {
      setLoading(true);
      const data = await getAllReviews();
      setReviews(data);
    } catch (error) {
      console.error("Failed to load reviews:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (adminId) loadReviews();
  }, [adminId]);

  const handleRemove = async () => {
    if (!selectedReview || !adminId || !reason.trim()) return;

    try {
      setSaving(true);

      await removeReview(
        selectedReview._id,
        adminId,
        reason.trim()
      );

      setSelectedReview(null);
      setReason("");
      await loadReviews();
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to remove review");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B12] p-5 text-white sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">
            Review Management
          </h1>
          <p className="mt-2 text-sm text-[#A1A1AA]">
            Monitor customer reviews and manage inappropriate content.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-5">
            <p className="text-sm text-[#A1A1AA]">Total Reviews</p>
            <p className="mt-2 text-3xl font-bold">{reviews.length}</p>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-5">
            <p className="text-sm text-[#A1A1AA]">Visible Reviews</p>
            <p className="mt-2 text-3xl font-bold">
              {reviews.filter((review) => review.status === "visible").length}
            </p>
          </div>
        </div>

        {loading ? (
          <p className="py-12 text-center text-[#A1A1AA]">Loading reviews...</p>
        ) : reviews.length === 0 ? (
          <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-12 text-center">
            No customer reviews found.
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {reviews.map((review) => (
              <div
                key={review._id}
                className="rounded-xl border border-white/[0.08] bg-[#151522] p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-semibold">
                      {review.product?.name || "Product"}
                    </h2>
                    <p className="mt-1 text-sm text-[#A1A1AA]">
                      Reviewer: {review.buyer?.name || "Customer"}
                    </p>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs ${
                      review.status === "visible"
                        ? "bg-green-500/10 text-green-400"
                        : "bg-red-500/10 text-red-400"
                    }`}
                  >
                    {review.status}
                  </span>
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

                {review.status === "removed" && review.moderationReason && (
                  <div className="mt-4 rounded-lg bg-red-500/10 p-3">
                    <p className="text-xs font-semibold text-red-400">
                      Moderation Reason
                    </p>
                    <p className="mt-1 text-sm text-[#A1A1AA]">
                      {review.moderationReason}
                    </p>
                  </div>
                )}

                {review.status === "visible" && (
                  <button
                    onClick={() => setSelectedReview(review)}
                    className="mt-5 rounded-lg border border-red-500/30 px-4 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
                  >
                    Remove Review
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-lg rounded-xl border border-white/[0.08] bg-[#151522] p-6">
            <h2 className="text-xl font-bold">Remove Review</h2>

            <p className="mt-2 text-sm text-[#A1A1AA]">
              Explain why this review violates platform rules.
            </p>

            <label className="mt-5 block text-sm font-medium">
              Moderation Reason *
            </label>

            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={4}
              placeholder="Enter the reason for removing this review..."
              className="mt-2 w-full rounded-lg border border-white/10 bg-[#0B0B12] p-3 text-sm outline-none focus:border-[#8B5CF6]"
            />

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => {
                  setSelectedReview(null);
                  setReason("");
                }}
                disabled={saving}
                className="rounded-lg border border-white/10 px-4 py-2 text-sm"
              >
                Cancel
              </button>

              <button
                onClick={handleRemove}
                disabled={saving || !reason.trim()}
                className="rounded-lg bg-red-500 px-5 py-2 text-sm font-semibold text-white hover:bg-red-600 disabled:opacity-50"
              >
                {saving ? "Removing..." : "Confirm Removal"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
