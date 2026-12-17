// "use client";

// import { categories } from "@/components/Home/categories";
// import { ArrowLeft, PackagePlus } from "lucide-react";
// import Link from "next/link";
// import { ImagePlus, Images, LoaderCircle, X } from "lucide-react";
// import { toast } from "react-toastify";
// import { useState } from "react";
// import { uploadImage } from "@/components/shared/imagebb";
// import { FileArchive, FileUp, File, Trash2 } from "lucide-react";

// const AddProductPage = () => {
//   const [thumbnail, setThumbnail] = useState("");
//   const [previewImages, setPreviewImages] = useState<string[]>([]);
//   const [uploadingThumbnail, setUploadingThumbnail] = useState(false);
//   const [uploadingPreviews, setUploadingPreviews] = useState(false);
//   const [productFile, setProductFile] = useState<File | null>(null);
//   const handleThumbnailUpload = async (
//     e: React.ChangeEvent<HTMLInputElement>,
//   ) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     setUploadingThumbnail(true);

//     try {
//       const imageUrl = await uploadImage(file);
//       setThumbnail(imageUrl);
//       toast.success("Thumbnail uploaded successfully!");
//     } catch (error) {
//       toast.error(error instanceof Error ? error.message : "Upload failed!");
//     } finally {
//       setUploadingThumbnail(false);
//       e.target.value = "";
//     }
//   };

//   const handlePreviewUpload = async (
//     e: React.ChangeEvent<HTMLInputElement>,
//   ) => {
//     const files = Array.from(e.target.files || []);
//     if (!files.length) return;

//     if (previewImages.length + files.length > 5) {
//       toast.error("You can upload a maximum of 5 preview images.");
//       e.target.value = "";
//       return;
//     }

//     setUploadingPreviews(true);

//     try {
//       const uploadedImages = await Promise.all(files.map(uploadImage));
//       setPreviewImages((previous) => [...previous, ...uploadedImages]);
//       toast.success("Preview images uploaded successfully!");
//     } catch (error) {
//       toast.error(error instanceof Error ? error.message : "Upload failed!");
//     } finally {
//       setUploadingPreviews(false);
//       e.target.value = "";
//     }
//   };

//   const handleProductFile = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];

//     if (!file) return;

//     const allowedTypes = [
//       ".zip",
//       ".rar",
//       ".pdf",
//       ".psd",
//       ".fig",
//       ".ai",
//       ".sketch",
//       ".html",
//       ".css",
//       ".js",
//       ".ts",
//     ];

//     const extension = file.name.split(".").pop()?.toLowerCase();
//     const maxSize = 50 * 1024 * 1024;

//     if (!extension || !allowedTypes.includes(`.${extension}`)) {
//       toast.error("This file type is not supported.");
//       e.target.value = "";
//       return;
//     }

//     if (file.size > maxSize) {
//       toast.error("Product file must be smaller than 100MB.");
//       e.target.value = "";
//       return;
//     }

//     setProductFile(file);
//     toast.success("Product file selected successfully!");
//     e.target.value = "";
//   };
//   return (
//     <div className="min-h-screen space-y-6 bg-[#0B0B12] p-4 text-white sm:p-6 lg:p-8">
//       {/* Back Navigation */}
//       <Link
//         href="/dashboard/seller/products"
//         className="inline-flex items-center gap-2 text-sm text-[#A1A1AA] transition hover:text-[#C4B5FD]"
//       >
//         <ArrowLeft size={18} />
//         Back to My Products
//       </Link>

//       {/* Page Heading */}
//       <div>
//         <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#2D1B69]">
//           <PackagePlus size={24} className="text-[#C4B5FD]" />
//         </div>

//         <h1 className="text-2xl font-bold sm:text-3xl">Add New Product</h1>

//         <p className="mt-2 text-sm text-[#A1A1AA]">
//           Share your digital creation with the PixelMart community.
//         </p>
//       </div>

//       {/* Product Form */}
//       <form className="space-y-8 rounded-2xl border border-white/[0.08] bg-[#151522] p-5 sm:p-7 lg:p-8">
//         {/* Product Details */}
//         <section>
//           <div className="mb-6">
//             <h2 className="text-lg font-semibold">Product Details</h2>
//             <p className="mt-1 text-sm text-[#71717A]">
//               Provide basic information about your digital product.
//             </p>
//           </div>

//           <div className="space-y-5">
//             {/* Product Name */}
//             <div>
//               <label className="mb-2 block text-sm font-medium text-[#D4D4DC]">
//                 Product Name <span className="text-red-400">*</span>
//               </label>

//               <input
//                 type="text"
//                 name="name"
//                 required
//                 maxLength={100}
//                 placeholder="e.g. Modern Portfolio Website Template"
//                 className="w-full rounded-xl border border-white/[0.08] bg-[#0B0B12] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#71717A] focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/20"
//               />
//             </div>

//             {/* Category */}
//             <div>
//               <label className="mb-2 block text-sm font-medium text-[#D4D4DC]">
//                 Category <span className="text-red-400">*</span>
//               </label>

//               <select
//                 name="category"
//                 required
//                 defaultValue=""
//                 className="w-full rounded-xl border border-white/[0.08] bg-[#0B0B12] px-4 py-3 text-sm text-white outline-none transition focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/20"
//               >
//                 <option value="" disabled>
//                   Select a category
//                 </option>

//                 {categories.map((category) => (
//                   <option key={category} value={category}>
//                     {category}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             {/* Short Description */}
//             <div>
//               <label className="mb-2 block text-sm font-medium text-[#D4D4DC]">
//                 Short Description <span className="text-red-400">*</span>
//               </label>

//               <textarea
//                 name="shortDescription"
//                 required
//                 maxLength={200}
//                 rows={2}
//                 placeholder="Write a short introduction about your product..."
//                 className="w-full resize-none rounded-xl border border-white/[0.08] bg-[#0B0B12] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#71717A] focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/20"
//               />

//               <p className="mt-1 text-right text-xs text-[#71717A]">
//                 Maximum 200 characters
//               </p>
//             </div>

//             {/* Full Description */}
//             <div>
//               <label className="mb-2 block text-sm font-medium text-[#D4D4DC]">
//                 Full Description <span className="text-red-400">*</span>
//               </label>

//               <textarea
//                 name="description"
//                 required
//                 rows={6}
//                 placeholder="Describe your product, its features, what is included, and how buyers can use it..."
//                 className="w-full resize-y rounded-xl border border-white/[0.08] bg-[#0B0B12] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#71717A] focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/20"
//               />
//             </div>
//           </div>
//         </section>

//         {/* Product Gallery */}
//         <section className="border-t border-white/[0.08] pt-8">
//           <div className="mb-6">
//             <h2 className="text-lg font-semibold">Product Gallery</h2>
//             <p className="mt-1 text-sm text-[#71717A]">
//               Upload a thumbnail and preview images to showcase your product.
//             </p>
//           </div>

//           <div className="grid gap-6 lg:grid-cols-2">
//             {/* Thumbnail Image */}
//             <div>
//               <label className="mb-2 block text-sm font-medium text-[#D4D4DC]">
//                 Thumbnail Image <span className="text-red-400">*</span>
//               </label>

//               <div className="rounded-xl border border-dashed border-white/[0.15] bg-[#0B0B12] p-4">
//                 {thumbnail ? (
//                   <div className="relative">
//                     <img
//                       src={thumbnail}
//                       alt="Product thumbnail"
//                       className="h-56 w-full rounded-lg object-cover"
//                     />
//                     <button
//                       type="button"
//                       onClick={() => setThumbnail("")}
//                       className="absolute right-2 top-2 rounded-full bg-red-500 p-2 text-white hover:bg-red-600"
//                     >
//                       <X size={16} />
//                     </button>
//                   </div>
//                 ) : (
//                   <label className="flex min-h-56 cursor-pointer flex-col items-center justify-center gap-3 text-center">
//                     {uploadingThumbnail ? (
//                       <LoaderCircle
//                         size={36}
//                         className="animate-spin text-[#8B5CF6]"
//                       />
//                     ) : (
//                       <ImagePlus size={36} className="text-[#C4B5FD]" />
//                     )}

//                     <div>
//                       <p className="text-sm font-semibold text-white">
//                         {uploadingThumbnail
//                           ? "Uploading..."
//                           : "Upload Thumbnail"}
//                       </p>
//                       <p className="mt-1 text-xs text-[#71717A]">
//                         PNG, JPG or WEBP · Maximum 5MB
//                       </p>
//                     </div>

//                     {!uploadingThumbnail && (
//                       <span className="rounded-lg bg-[#2D1B69] px-4 py-2 text-sm font-medium text-[#C4B5FD]">
//                         Choose Image
//                       </span>
//                     )}

//                     <input
//                       type="file"
//                       accept="image/png,image/jpeg,image/webp"
//                       onChange={handleThumbnailUpload}
//                       disabled={uploadingThumbnail}
//                       className="hidden"
//                     />
//                   </label>
//                 )}
//               </div>
//             </div>

//             {/* Preview Images */}
//             <div>
//               <label className="mb-2 block text-sm font-medium text-[#D4D4DC]">
//                 Preview Images <span className="text-red-400">*</span>
//               </label>

//               <div className="rounded-xl border border-dashed border-white/[0.15] bg-[#0B0B12] p-4">
//                 <div className="grid grid-cols-2 gap-3">
//                   {previewImages.map((image, index) => (
//                     <div key={image} className="relative">
//                       <img
//                         src={image}
//                         alt={`Preview ${index + 1}`}
//                         className="h-28 w-full rounded-lg object-cover"
//                       />
//                       <button
//                         type="button"
//                         onClick={() =>
//                           setPreviewImages((previous) =>
//                             previous.filter((item) => item !== image),
//                           )
//                         }
//                         className="absolute right-1 top-1 rounded-full bg-red-500 p-1.5 text-white hover:bg-red-600"
//                       >
//                         <X size={14} />
//                       </button>
//                     </div>
//                   ))}
//                 </div>

//                 {previewImages.length < 5 && (
//                   <label className="mt-3 flex min-h-36 cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border border-white/[0.08] text-center transition hover:bg-white/[0.03]">
//                     {uploadingPreviews ? (
//                       <LoaderCircle
//                         size={30}
//                         className="animate-spin text-[#8B5CF6]"
//                       />
//                     ) : (
//                       <Images size={30} className="text-[#C4B5FD]" />
//                     )}

//                     <div>
//                       <p className="text-sm font-medium text-white">
//                         {uploadingPreviews
//                           ? "Uploading images..."
//                           : "Add Preview Images"}
//                       </p>
//                       <p className="mt-1 text-xs text-[#71717A]">
//                         {previewImages.length}/5 images · Maximum 5MB each
//                       </p>
//                     </div>

//                     {!uploadingPreviews && (
//                       <input
//                         type="file"
//                         accept="image/png,image/jpeg,image/webp"
//                         multiple
//                         onChange={handlePreviewUpload}
//                         disabled={uploadingPreviews}
//                         className="hidden"
//                       />
//                     )}
//                   </label>
//                 )}
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Digital Product File */}
//         <section className="border-t border-white/[0.08] pt-8">
//           <div className="mb-6">
//             <h2 className="text-lg font-semibold">Digital Product File</h2>
//             <p className="mt-1 text-sm text-[#71717A]">
//               Upload the actual downloadable file that buyers will receive after
//               purchase.
//             </p>
//           </div>

//           <div className="rounded-xl border border-dashed border-white/[0.15] bg-[#0B0B12] p-5 sm:p-8">
//             {productFile ? (
//               <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//                 <div className="flex min-w-0 items-center gap-3">
//                   <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#2D1B69]">
//                     <FileArchive size={24} className="text-[#C4B5FD]" />
//                   </div>

//                   <div className="min-w-0">
//                     <p className="truncate text-sm font-semibold text-white">
//                       {productFile.name}
//                     </p>
//                     <p className="mt-1 text-xs text-[#A1A1AA]">
//                       {(productFile.size / (1024 * 1024)).toFixed(2)} MB
//                       {" · "}
//                       {productFile.name.split(".").pop()?.toUpperCase()}
//                     </p>
//                   </div>
//                 </div>

//                 <button
//                   type="button"
//                   onClick={() => setProductFile(null)}
//                   className="flex items-center justify-center gap-2 rounded-lg border border-red-500/20 px-4 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
//                 >
//                   <Trash2 size={16} />
//                   Remove File
//                 </button>
//               </div>
//             ) : (
//               <label className="flex cursor-pointer flex-col items-center justify-center gap-3 text-center">
//                 <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2D1B69]">
//                   <FileUp size={28} className="text-[#C4B5FD]" />
//                 </div>

//                 <div>
//                   <p className="font-semibold text-white">
//                     Upload Digital Product
//                   </p>
//                   <p className="mt-1 text-xs text-[#71717A]">
//                     ZIP, RAR, PDF, PSD, FIG, AI and more
//                   </p>
//                   <p className="mt-1 text-xs text-[#71717A]">
//                     Maximum file size: 100MB
//                   </p>
//                 </div>

//                 <span className="rounded-lg bg-[#8B5CF6] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#7C3AED]">
//                   Choose Product File
//                 </span>

//                 <input
//                   type="file"
//                   accept=".zip,.rar,.pdf,.psd,.fig,.ai,.sketch,.html,.css,.js,.ts"
//                   onChange={handleProductFile}
//                   className="hidden"
//                 />
//               </label>
//             )}
//           </div>

//           <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#8B5CF6]/20 bg-[#8B5CF6]/10 p-4">
//             <File size={20} className="mt-0.5 shrink-0 text-[#C4B5FD]" />
//             <div>
//               <p className="text-sm font-semibold text-[#C4B5FD]">
//                 Private File Storage
//               </p>
//               <p className="mt-1 text-xs leading-5 text-[#A1A1AA]">
//                 Your original product file will be stored privately. Buyers will
//                 only be able to download it after a verified purchase.
//               </p>
//             </div>
//           </div>
//         </section>
//       </form>
//     </div>
//   );
// };

// export default AddProductPage;


"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  PackagePlus,
  ImagePlus,
  Images,
  LoaderCircle,
  X,
  FileArchive,
  FileUp,
  File,
  Trash2,
} from "lucide-react";
import { toast } from "react-toastify";

import { categories } from "@/components/Home/categories";
import { uploadImage } from "@/components/shared/imagebb";
import { apiFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

const AddProductPage = () => {
  const router = useRouter();
const { data: session, isPending } = authClient.useSession();
console.log("Session loading:", isPending);
console.log("Session data:", session);
console.log("Session user ID:", session?.user?.id);
console.log("Add Product Session:", { isPending, session });

  const [thumbnail, setThumbnail] = useState("");
  const [previewImages, setPreviewImages] = useState<string[]>([]);
  const [uploadingThumbnail, setUploadingThumbnail] = useState(false);
  const [uploadingPreviews, setUploadingPreviews] = useState(false);
  const [productFile, setProductFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Upload Thumbnail
  const handleThumbnailUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingThumbnail(true);

    try {
      const imageUrl = await uploadImage(file);
      setThumbnail(imageUrl);
      toast.success("Thumbnail uploaded successfully!");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Upload failed!");
    } finally {
      setUploadingThumbnail(false);
      e.target.value = "";
    }
  };

  // Upload Preview Images
  const handlePreviewUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    if (previewImages.length + files.length > 5) {
      toast.error("You can upload a maximum of 5 preview images.");
      e.target.value = "";
      return;
    }

    setUploadingPreviews(true);

    try {
      const uploadedImages = await Promise.all(files.map(uploadImage));
      setPreviewImages((previous) => [...previous, ...uploadedImages]);
      toast.success("Preview images uploaded successfully!");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Upload failed!");
    } finally {
      setUploadingPreviews(false);
      e.target.value = "";
    }
  };

  // Select Digital Product File
  const handleProductFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = [
      ".zip",
      ".rar",
      ".pdf",
      ".psd",
      ".fig",
      ".ai",
      ".sketch",
      ".html",
      ".css",
      ".js",
      ".ts",
    ];

    const extension = file.name.split(".").pop()?.toLowerCase();
    const maxSize = 50 * 1024 * 1024;

    if (!extension || !allowedTypes.includes(`.${extension}`)) {
      toast.error("This file type is not supported.");
      e.target.value = "";
      return;
    }

    if (file.size > maxSize) {
      toast.error("Product file must be smaller than 50MB.");
      e.target.value = "";
      return;
    }

    setProductFile(file);
    toast.success("Product file selected successfully!");
    e.target.value = "";
  };

  // Submit Product
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!thumbnail) {
      toast.error("Please upload a thumbnail image.");
      return;
    }

    if (previewImages.length === 0) {
      toast.error("Please upload at least one preview image.");
      return;
    }

    if (!productFile) {
      toast.error("Please select your digital product file.");
      return;
    }

    const sellerId = session?.user?.id;
    

    if (!sellerId) {
      toast.error("Please sign in before submitting a product.");
      return;
    }

    setSubmitting(true);

    try {
      const formData = new FormData(e.currentTarget);

      const tagsValue = formData.get("tags") as string;

      const parsedTags = tagsValue
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean);

      if (parsedTags.length === 0) {
        toast.error("Please provide at least one tag.");
        return;
      }

      formData.set("thumbnail", thumbnail);
      formData.set("previewImages", JSON.stringify(previewImages));
      formData.set("tags", JSON.stringify(parsedTags));
      formData.set("sellerId", sellerId);
      formData.set("productFile", productFile);

      await apiFetch("/seller/products", {
        method: "POST",
        body: formData,
      });

      toast.success("Product submitted for admin approval!");

      router.push("/dashboard/seller/products");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Product submission failed.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen space-y-6 bg-[#0B0B12] p-4 text-white sm:p-6 lg:p-8">
      {/* Back Navigation */}
      <Link
        href="/dashboard/seller/products"
        className="inline-flex items-center gap-2 text-sm text-[#A1A1AA] transition hover:text-[#C4B5FD]"
      >
        <ArrowLeft size={18} />
        Back to My Products
      </Link>

      {/* Page Heading */}
      <div>
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#2D1B69]">
          <PackagePlus size={24} className="text-[#C4B5FD]" />
        </div>

        <h1 className="text-2xl font-bold sm:text-3xl">Add New Product</h1>

        <p className="mt-2 text-sm text-[#A1A1AA]">
          Share your digital creation with the PixelMart community.
        </p>
      </div>

      {/* Product Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-8 rounded-2xl border border-white/[0.08] bg-[#151522] p-5 sm:p-7 lg:p-8"
      >
        {/* Product Details */}
        <section>
          <div className="mb-6">
            <h2 className="text-lg font-semibold">Product Details</h2>
            <p className="mt-1 text-sm text-[#71717A]">
              Provide basic information about your digital product.
            </p>
          </div>

          <div className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-[#D4D4DC]">
                Product Name <span className="text-red-400">*</span>
              </label>

              <input
                type="text"
                name="name"
                required
                maxLength={100}
                placeholder="e.g. Modern Portfolio Website Template"
                className="w-full rounded-xl border border-white/[0.08] bg-[#0B0B12] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#71717A] focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#D4D4DC]">
                Category <span className="text-red-400">*</span>
              </label>

              <select
                name="category"
                required
                defaultValue=""
                className="w-full rounded-xl border border-white/[0.08] bg-[#0B0B12] px-4 py-3 text-sm text-white outline-none transition focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/20"
              >
                <option value="" disabled>
                  Select a category
                </option>

                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#D4D4DC]">
                Short Description <span className="text-red-400">*</span>
              </label>

              <textarea
                name="shortDescription"
                required
                maxLength={200}
                rows={2}
                placeholder="Write a short introduction about your product..."
                className="w-full resize-none rounded-xl border border-white/[0.08] bg-[#0B0B12] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#71717A] focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/20"
              />

              <p className="mt-1 text-right text-xs text-[#71717A]">
                Maximum 200 characters
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#D4D4DC]">
                Full Description <span className="text-red-400">*</span>
              </label>

              <textarea
                name="description"
                required
                rows={6}
                placeholder="Describe your product, its features, what is included, and how buyers can use it..."
                className="w-full resize-y rounded-xl border border-white/[0.08] bg-[#0B0B12] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#71717A] focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/20"
              />
            </div>
          </div>
        </section>

        {/* Product Gallery */}
        <section className="border-t border-white/[0.08] pt-8">
          <div className="mb-6">
            <h2 className="text-lg font-semibold">Product Gallery</h2>
            <p className="mt-1 text-sm text-[#71717A]">
              Upload a thumbnail and preview images to showcase your product.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Thumbnail */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#D4D4DC]">
                Thumbnail Image <span className="text-red-400">*</span>
              </label>

              <div className="rounded-xl border border-dashed border-white/[0.15] bg-[#0B0B12] p-4">
                {thumbnail ? (
                  <div className="relative">
                    <img
                      src={thumbnail}
                      alt="Product thumbnail"
                      className="h-56 w-full rounded-lg object-cover"
                    />

                    <button
                      type="button"
                      onClick={() => setThumbnail("")}
                      className="absolute right-2 top-2 rounded-full bg-red-500 p-2 text-white hover:bg-red-600"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <label className="flex min-h-56 cursor-pointer flex-col items-center justify-center gap-3 text-center">
                    {uploadingThumbnail ? (
                      <LoaderCircle
                        size={36}
                        className="animate-spin text-[#8B5CF6]"
                      />
                    ) : (
                      <ImagePlus size={36} className="text-[#C4B5FD]" />
                    )}

                    <div>
                      <p className="text-sm font-semibold text-white">
                        {uploadingThumbnail
                          ? "Uploading..."
                          : "Upload Thumbnail"}
                      </p>

                      <p className="mt-1 text-xs text-[#71717A]">
                        PNG, JPG or WEBP · Maximum 5MB
                      </p>
                    </div>

                    {!uploadingThumbnail && (
                      <span className="rounded-lg bg-[#2D1B69] px-4 py-2 text-sm font-medium text-[#C4B5FD]">
                        Choose Image
                      </span>
                    )}

                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleThumbnailUpload}
                      disabled={uploadingThumbnail}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            </div>

            {/* Preview Images */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#D4D4DC]">
                Preview Images <span className="text-red-400">*</span>
              </label>

              <div className="rounded-xl border border-dashed border-white/[0.15] bg-[#0B0B12] p-4">
                <div className="grid grid-cols-2 gap-3">
                  {previewImages.map((image, index) => (
                    <div key={image} className="relative">
                      <img
                        src={image}
                        alt={`Preview ${index + 1}`}
                        className="h-28 w-full rounded-lg object-cover"
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setPreviewImages((previous) =>
                            previous.filter((item) => item !== image),
                          )
                        }
                        className="absolute right-1 top-1 rounded-full bg-red-500 p-1.5 text-white hover:bg-red-600"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>

                {previewImages.length < 5 && (
                  <label className="mt-3 flex min-h-36 cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border border-white/[0.08] text-center transition hover:bg-white/[0.03]">
                    {uploadingPreviews ? (
                      <LoaderCircle
                        size={30}
                        className="animate-spin text-[#8B5CF6]"
                      />
                    ) : (
                      <Images size={30} className="text-[#C4B5FD]" />
                    )}

                    <div>
                      <p className="text-sm font-medium text-white">
                        {uploadingPreviews
                          ? "Uploading images..."
                          : "Add Preview Images"}
                      </p>

                      <p className="mt-1 text-xs text-[#71717A]">
                        {previewImages.length}/5 images · Maximum 5MB each
                      </p>
                    </div>

                    {!uploadingPreviews && (
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        multiple
                        onChange={handlePreviewUpload}
                        className="hidden"
                      />
                    )}
                  </label>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Digital Product File */}
        <section className="border-t border-white/[0.08] pt-8">
          <div className="mb-6">
            <h2 className="text-lg font-semibold">Digital Product File</h2>

            <p className="mt-1 text-sm text-[#71717A]">
              Upload the actual downloadable file that buyers will receive
              after purchase.
            </p>
          </div>

          <div className="rounded-xl border border-dashed border-white/[0.15] bg-[#0B0B12] p-5 sm:p-8">
            {productFile ? (
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#2D1B69]">
                    <FileArchive size={24} className="text-[#C4B5FD]" />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">
                      {productFile.name}
                    </p>

                    <p className="mt-1 text-xs text-[#A1A1AA]">
                      {(productFile.size / (1024 * 1024)).toFixed(2)} MB
                      {" · "}
                      {productFile.name.split(".").pop()?.toUpperCase()}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setProductFile(null)}
                  className="flex items-center justify-center gap-2 rounded-lg border border-red-500/20 px-4 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
                >
                  <Trash2 size={16} />
                  Remove File
                </button>
              </div>
            ) : (
              <label className="flex cursor-pointer flex-col items-center justify-center gap-3 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2D1B69]">
                  <FileUp size={28} className="text-[#C4B5FD]" />
                </div>

                <div>
                  <p className="font-semibold text-white">
                    Upload Digital Product
                  </p>

                  <p className="mt-1 text-xs text-[#71717A]">
                    ZIP, RAR, PDF, PSD, FIG, AI and more
                  </p>

                  <p className="mt-1 text-xs text-[#71717A]">
                    Maximum file size: 50MB
                  </p>
                </div>

                <span className="rounded-lg bg-[#8B5CF6] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#7C3AED]">
                  Choose Product File
                </span>

                <input
                  type="file"
                  accept=".zip,.rar,.pdf,.psd,.fig,.ai,.sketch,.html,.css,.js,.ts"
                  onChange={handleProductFile}
                  className="hidden"
                />
              </label>
            )}
          </div>

          <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#8B5CF6]/20 bg-[#8B5CF6]/10 p-4">
            <File size={20} className="mt-0.5 shrink-0 text-[#C4B5FD]" />

            <div>
              <p className="text-sm font-semibold text-[#C4B5FD]">
                Private File Storage
              </p>

              <p className="mt-1 text-xs leading-5 text-[#A1A1AA]">
                Your original product file will be stored privately. Buyers
                will only be able to download it after a verified purchase.
              </p>
            </div>
          </div>
        </section>

        {/* Pricing and Tags */}
        <section className="border-t border-white/[0.08] pt-8">
          <div className="mb-6">
            <h2 className="text-lg font-semibold">Pricing and Tags</h2>

            <p className="mt-1 text-sm text-[#71717A]">
              Set your product price and help buyers discover it.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-[#D4D4DC]">
                Regular Price ($) *
              </label>

              <input
                type="number"
                name="regularPrice"
                required
                min="0.01"
                step="0.01"
                placeholder="25"
                className="w-full rounded-xl border border-white/[0.08] bg-[#0B0B12] px-4 py-3 text-sm text-white outline-none focus:border-[#8B5CF6]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#D4D4DC]">
                Discount Price ($)
              </label>

              <input
                type="number"
                name="discountPrice"
                min="0.01"
                step="0.01"
                placeholder="20 (Optional)"
                className="w-full rounded-xl border border-white/[0.08] bg-[#0B0B12] px-4 py-3 text-sm text-white outline-none focus:border-[#8B5CF6]"
              />
            </div>
          </div>

          <div className="mt-5">
            <label className="mb-2 block text-sm font-medium text-[#D4D4DC]">
              Tags *
            </label>

            <input
              type="text"
              name="tags"
              required
              placeholder="portfolio, website, responsive"
              className="w-full rounded-xl border border-white/[0.08] bg-[#0B0B12] px-4 py-3 text-sm text-white outline-none focus:border-[#8B5CF6]"
            />

            <p className="mt-2 text-xs text-[#71717A]">
              Separate tags with commas.
            </p>
          </div>
        </section>

        {/* Form Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 border-t border-white/[0.08] pt-6 sm:flex-row">
          <Link
            href="/dashboard/seller/products"
            className="rounded-xl border border-white/[0.1] px-6 py-3 text-center text-sm font-medium text-[#A1A1AA] transition hover:bg-white/[0.05]"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={
              submitting ||
              uploadingThumbnail ||
              uploadingPreviews
            }
            className="flex items-center justify-center gap-2 rounded-xl bg-[#8B5CF6] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#7C3AED] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitting && (
              <LoaderCircle size={18} className="animate-spin" />
            )}

            {submitting ? "Submitting..." : "Submit for Approval"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProductPage;

