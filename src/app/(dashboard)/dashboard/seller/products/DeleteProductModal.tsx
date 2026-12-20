
"use client";

import { useState } from "react";
import { Trash2, X, Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import { deleteSellerProduct } from "@/services/product.service";

interface DeleteProductModalProps {
  productId: string;
  // sellerId: string;
  productName: string;
  onClose: () => void;
  onSuccess: () => void;
}

export default function DeleteProductModal({
  productId,
  // sellerId,
  productName,
  onClose,
  onSuccess,
}: DeleteProductModalProps) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    try {
      setLoading(true);

      // await deleteSellerProduct(productId, sellerId);
      await deleteSellerProduct(productId);

      toast.success("Product deleted successfully!");
      onSuccess();
      onClose();
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete product.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#151522] p-6">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
            <Trash2 size={22} />
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="rounded-lg p-2 text-[#A1A1AA] hover:bg-white/10 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        <h2 className="text-lg font-semibold text-white">
          Delete Product?
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#A1A1AA]">
          Are you sure you want to delete{" "}
          <span className="font-medium text-white">
            {productName}
          </span>
          ? This action cannot be undone.
        </p>

        <div className="mt-7 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="rounded-lg border border-white/10 px-5 py-2.5 text-sm text-white hover:bg-white/5"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleDelete}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg bg-red-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-red-600 disabled:opacity-60"
          >
            {loading && <Loader2 size={16} className="animate-spin" />}
            {loading ? "Deleting..." : "Delete Product"}
          </button>
        </div>
      </div>
    </div>
  );
}
