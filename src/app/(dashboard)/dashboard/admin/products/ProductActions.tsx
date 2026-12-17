
"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { archiveProduct, deleteAdminProduct, Product, updateProductStatus } from "@/services/product.service";



interface ProductActionsProps {
  product: Product;
  adminId: string;
  onUpdated: (updatedProduct: Product) => void;
  onDeleted: (productId: string) => void;
}

type ModalType = "view" | "reject" | "archive" | "delete" | null;

export default function ProductActions({
  product,
  adminId,
  onUpdated,
  onDeleted,
}: ProductActionsProps) {
  const [modal, setModal] = useState<ModalType>(null);
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const closeModal = () => {
    if (loading) return;

    setModal(null);
    setReason("");
    setError("");
  };

  const handleReject = async () => {
    if (!reason.trim()) {
      setError("Please provide a rejection reason.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await updateProductStatus(
        product._id,
        adminId,
        "rejected",
        reason.trim()
      );

      onUpdated({
        ...product,
        status: "rejected",
        rejectionReason: reason.trim(),
      });

      closeAfterSuccess();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to reject product"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleArchive = async () => {
    try {
      setLoading(true);
      setError("");

      await archiveProduct(product._id, adminId);

      onUpdated({
        ...product,
        status: "archived",
      });

      closeAfterSuccess();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to archive product"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      setLoading(true);
      setError("");

      await deleteAdminProduct(product._id, adminId);

      onDeleted(product._id);

      closeAfterSuccess();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to delete product"
      );
    } finally {
      setLoading(false);
    }
  };

  const closeAfterSuccess = () => {
    setModal(null);
    setReason("");
    setError("");
  };

  return (
    <>
      <div className="flex items-center gap-3">
        <button
          onClick={() => setModal("view")}
          className="text-[#C4B5FD] transition hover:text-white"
        >
          View
        </button>

        {product.status === "pending" && (
          <button
            onClick={() => {
              setError("");
              setModal("reject");
            }}
            className="text-red-400 transition hover:text-red-300"
          >
            Reject
          </button>
        )}

        {product.status !== "archived" && (
          <button
            onClick={() => {
              setError("");
              setModal("archive");
            }}
            className="text-[#A1A1AA] transition hover:text-white"
          >
            Archive
          </button>
        )}

        <button
          onClick={() => {
            setError("");
            setModal("delete");
          }}
          className="text-red-400 transition hover:text-red-300"
        >
          Delete
        </button>
      </div>

      {/* Modal */}
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={closeModal}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-white/[0.08] bg-[#151522] p-5 shadow-xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">
                {modal === "view" && "Product Details"}
                {modal === "reject" && "Reject Product"}
                {modal === "archive" && "Archive Product"}
                {modal === "delete" && "Delete Product"}
              </h2>

              <button
                onClick={closeModal}
                disabled={loading}
                className="text-[#A1A1AA] transition hover:text-white disabled:opacity-50"
              >
                <X size={20} />
              </button>
            </div>

            {/* View Product */}
            {modal === "view" && (
              <div className="mt-5 space-y-4">
                <div className="overflow-hidden rounded-lg bg-[#0B0B12]">
                  <img
                    src={product.thumbnail}
                    alt={product.name}
                    className="h-48 w-full object-cover"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#A1A1AA]">
                    {product.shortDescription}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-[#71717A]">Category</p>
                    <p className="mt-1 text-sm text-white">
                      {product.category}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#71717A]">Price</p>
                    <p className="mt-1 text-sm text-white">
                      ${product.discountPrice ?? product.regularPrice}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#71717A]">Status</p>
                    <p className="mt-1 text-sm capitalize text-white">
                      {product.status}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#71717A]">Submission Date</p>
                    <p className="mt-1 text-sm text-white">
                      {new Date(product.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-[#71717A]">Description</p>
                  <p className="mt-1 whitespace-pre-wrap text-sm text-[#A1A1AA]">
                    {product.description}
                  </p>
                </div>

                {product.previewImages?.length > 0 && (
                  <div>
                    <p className="mb-2 text-xs text-[#71717A]">
                      Preview Images
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {product.previewImages.map((image, index) => (
                        <img
                          key={`${image}-${index}`}
                          src={image}
                          alt={`${product.name} preview ${index + 1}`}
                          className="h-20 w-full rounded-lg object-cover"
                        />
                      ))}
                    </div>
                  </div>
                )}

                {product.tags?.length > 0 && (
                  <div>
                    <p className="mb-2 text-xs text-[#71717A]">Tags</p>
                    <div className="flex flex-wrap gap-2">
                      {product.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-[#2D1B69]/40 px-2 py-1 text-xs text-[#C4B5FD]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {product.rejectionReason && (
                  <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-3">
                    <p className="text-xs font-medium text-red-400">
                      Rejection Reason
                    </p>
                    <p className="mt-1 text-sm text-[#A1A1AA]">
                      {product.rejectionReason}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Reject Product */}
            {modal === "reject" && (
              <div className="mt-5">
                <p className="text-sm text-[#A1A1AA]">
                  You are rejecting{" "}
                  <span className="font-medium text-white">
                    {product.name}
                  </span>
                  . Please provide a reason for rejection.
                </p>

                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Enter rejection reason..."
                  rows={4}
                  maxLength={1000}
                  className="mt-4 w-full resize-none rounded-lg border border-white/[0.08] bg-[#0B0B12] p-3 text-sm text-white outline-none transition focus:border-[#8B5CF6]"
                />

                <p className="mt-1 text-right text-xs text-[#71717A]">
                  {reason.length}/1000
                </p>

                {error && (
                  <p className="mt-2 text-sm text-red-400">{error}</p>
                )}

                <div className="mt-5 flex justify-end gap-3">
                  <button
                    onClick={closeModal}
                    disabled={loading}
                    className="rounded-lg bg-white/[0.06] px-4 py-2 text-sm text-[#A1A1AA] hover:bg-white/[0.1]"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={handleReject}
                    disabled={!reason.trim() || loading}
                    className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {loading ? "Rejecting..." : "Confirm Reject"}
                  </button>
                </div>
              </div>
            )}

            {/* Archive Product */}
            {modal === "archive" && (
              <div className="mt-5">
                <p className="text-sm leading-6 text-[#A1A1AA]">
                  Are you sure you want to archive{" "}
                  <span className="font-medium text-white">
                    {product.name}
                  </span>
                  ? The product will remain in the system with archived status.
                </p>

                {error && (
                  <p className="mt-3 text-sm text-red-400">{error}</p>
                )}

                <div className="mt-6 flex justify-end gap-3">
                  <button
                    onClick={closeModal}
                    disabled={loading}
                    className="rounded-lg bg-white/[0.06] px-4 py-2 text-sm text-[#A1A1AA] hover:bg-white/[0.1]"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={handleArchive}
                    disabled={loading}
                    className="rounded-lg bg-[#8B5CF6] px-4 py-2 text-sm font-medium text-white hover:bg-[#7C3AED] disabled:opacity-50"
                  >
                    {loading ? "Archiving..." : "Confirm Archive"}
                  </button>
                </div>
              </div>
            )}

            {/* Delete Product */}
            {modal === "delete" && (
              <div className="mt-5">
                <p className="text-sm leading-6 text-[#A1A1AA]">
                  Are you sure you want to permanently delete{" "}
                  <span className="font-medium text-white">
                    {product.name}
                  </span>
                  ? This action cannot be undone and the product file will be
                  removed permanently.
                </p>

                {error && (
                  <p className="mt-3 text-sm text-red-400">{error}</p>
                )}

                <div className="mt-6 flex justify-end gap-3">
                  <button
                    onClick={closeModal}
                    disabled={loading}
                    className="rounded-lg bg-white/[0.06] px-4 py-2 text-sm text-[#A1A1AA] hover:bg-white/[0.1]"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={handleDelete}
                    disabled={loading}
                    className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600 disabled:opacity-50"
                  >
                    {loading ? "Deleting..." : "Confirm Delete"}
                  </button>
                </div>
              </div>
            )}

            {modal === "view" && (
              <div className="mt-5 flex justify-end">
                <button
                  onClick={closeModal}
                  className="rounded-lg bg-white/[0.06] px-4 py-2 text-sm text-white hover:bg-white/[0.1]"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
