"use client";

import { useEffect, useState } from "react";
import { X, Upload, ImagePlus, Loader2 } from "lucide-react";
import { toast } from "react-toastify";

import { Product, updateSellerProduct } from "@/services/product.service";
import { uploadImage } from "@/components/shared/imagebb";
import { categories } from "@/components/Home/categories";


// interface Product {
//   _id: string;
//   name: string;
//   sellerId: string;
//   category: string;
//   shortDescription: string;
//   description: string;
//   thumbnail: string;
//   previewImages: string[];
//   regularPrice: number;
//   discountPrice?: number;
//   tags: string[];
// }

interface EditProductModalProps {
  product: Product;
  onClose: () => void;
  onSuccess: () => void;
}

export default function EditProductModal({
  product,
  onClose,
  onSuccess,
}: EditProductModalProps) {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
  name: product.name,
  category: product.category,
  shortDescription: product.shortDescription || "",
  description: product.description || "",
  thumbnail: product.thumbnail || "",
  previewImages: product.previewImages || [],
  regularPrice: product.regularPrice,
  discountPrice: product.discountPrice || 0,
  tags: (product.tags || []).join(", "),
});

  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [previewFiles, setPreviewFiles] = useState<File[]>([]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePreviewChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);

    if (files.length + formData.previewImages.length > 5) {
      toast.error("You can upload a maximum of 5 preview images.");
      return;
    }

    setPreviewFiles((prev) => [...prev, ...files]);
  };

  const removePreviewImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      previewImages: prev.previewImages.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);

      let thumbnail = formData.thumbnail;

      if (thumbnailFile) {
        thumbnail = await uploadImage(thumbnailFile);
      }

      const uploadedPreviews = await Promise.all(
        previewFiles.map((file) => uploadImage(file)),
      );

      const updatedData = {
        name: formData.name,
        category: formData.category,
        shortDescription: formData.shortDescription,
        description: formData.description,
        thumbnail,
        previewImages: [...formData.previewImages, ...uploadedPreviews],
        regularPrice: Number(formData.regularPrice),
        discountPrice: formData.discountPrice
          ? Number(formData.discountPrice)
          : undefined,
        tags: formData.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
      };

      await updateSellerProduct(product._id, product.sellerId, updatedData);

      toast.success("Product updated successfully!");
      onSuccess();
      onClose();
    } catch (error) {
      console.error(error);
      toast.error("Failed to update product.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/10 bg-[#151522]">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#151522] p-5">
          <div>
            <h2 className="text-xl font-semibold text-white">Edit Product</h2>
            <p className="mt-1 text-sm text-[#A1A1AA]">
              Update your product information.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[#A1A1AA] hover:bg-white/10 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-5">
          {/* Product Name */}
          <div>
            <label className="mb-2 block text-sm text-white">
              Product Name
            </label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-white/10 bg-[#0B0B12] px-4 py-3 text-white outline-none focus:border-[#8B5CF6]"
            />
          </div>

          {/* Category */}
          {/* Category */}
          <div>
            <label className="mb-2 block text-sm text-white">Category</label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-white/10 bg-[#0B0B12] px-4 py-3 text-white outline-none focus:border-[#8B5CF6]"
            >
              {categories.map((category) => (
                <option
                  key={category}
                  value={category}
                  className="bg-[#151522]"
                >
                  {category}
                </option>
              ))}
            </select>
          </div>

          {/* Short Description */}
          <div>
            <label className="mb-2 block text-sm text-white">
              Short Description
            </label>
            <input
              name="shortDescription"
              value={formData.shortDescription}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-white/10 bg-[#0B0B12] px-4 py-3 text-white outline-none focus:border-[#8B5CF6]"
            />
          </div>

          {/* Full Description */}
          <div>
            <label className="mb-2 block text-sm text-white">
              Full Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              required
              className="w-full rounded-lg border border-white/10 bg-[#0B0B12] px-4 py-3 text-white outline-none focus:border-[#8B5CF6]"
            />
          </div>

          {/* Thumbnail */}
          <div>
            <label className="mb-2 block text-sm text-white">Thumbnail</label>

            <div className="flex flex-wrap items-center gap-4">
              {formData.thumbnail && (
                <img
                  src={formData.thumbnail}
                  alt="Product thumbnail"
                  className="h-20 w-20 rounded-lg object-cover"
                />
              )}

              <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-[#0B0B12] px-4 py-3 text-sm text-white hover:border-[#8B5CF6]">
                <Upload size={16} />
                Change Thumbnail
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) =>
                    setThumbnailFile(e.target.files?.[0] || null)
                  }
                />
              </label>
            </div>
          </div>

          {/* Preview Images */}
          <div>
            <label className="mb-2 block text-sm text-white">
              Preview Images (Maximum 5)
            </label>

            <div className="flex flex-wrap gap-3">
              {formData.previewImages.map((image, index) => (
                <div key={`${image}-${index}`} className="relative">
                  <img
                    src={image}
                    alt={`Preview ${index + 1}`}
                    className="h-20 w-20 rounded-lg object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removePreviewImage(index)}
                    className="absolute -right-2 -top-2 rounded-full bg-red-500 p-1 text-white"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}

              {previewFiles.map((file, index) => (
                <div key={`${file.name}-${index}`} className="relative">
                  <div className="flex h-20 w-20 items-center justify-center rounded-lg border border-white/10 bg-[#0B0B12] text-xs text-[#A1A1AA]">
                    {file.name.slice(0, 12)}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewFiles((prev) =>
                        prev.filter((_, i) => i !== index),
                      )
                    }
                    className="absolute -right-2 -top-2 rounded-full bg-red-500 p-1 text-white"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}

              {formData.previewImages.length + previewFiles.length < 5 && (
                <label className="flex h-20 w-20 cursor-pointer items-center justify-center rounded-lg border border-dashed border-white/20 text-[#A1A1AA] hover:border-[#8B5CF6]">
                  <ImagePlus size={22} />
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    hidden
                    onChange={handlePreviewChange}
                  />
                </label>
              )}
            </div>
          </div>

          {/* Prices */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-white">
                Regular Price ($)
              </label>
              <input
                type="number"
                name="regularPrice"
                min="0"
                value={formData.regularPrice}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-white/10 bg-[#0B0B12] px-4 py-3 text-white outline-none focus:border-[#8B5CF6]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-white">
                Discount Price ($)
              </label>
              <input
                type="number"
                name="discountPrice"
                min="0"
                value={formData.discountPrice}
                onChange={handleChange}
                className="w-full rounded-lg border border-white/10 bg-[#0B0B12] px-4 py-3 text-white outline-none focus:border-[#8B5CF6]"
              />
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="mb-2 block text-sm text-white">
              Tags (comma separated)
            </label>
            <input
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="design, template, website"
              className="w-full rounded-lg border border-white/10 bg-[#0B0B12] px-4 py-3 text-white outline-none focus:border-[#8B5CF6]"
            />
          </div>

          {/* Existing Digital File */}
          <div className="rounded-lg border border-white/10 bg-[#0B0B12] p-4">
            <p className="text-sm font-medium text-white">
              Digital Product File
            </p>
            <p className="mt-1 text-xs text-[#A1A1AA]">
              Your existing digital file will remain unchanged. File replacement
              can be added after updating the backend PATCH route to support
              file uploads.
            </p>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="rounded-lg border border-white/10 px-5 py-2.5 text-sm text-white hover:bg-white/5"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 rounded-lg bg-[#8B5CF6] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#7C3AED] disabled:opacity-60"
            >
              {loading && <Loader2 size={16} className="animate-spin" />}
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
