
// "use client";

// import { useEffect, useState } from "react";
// import { useParams } from "next/navigation";
// import Link from "next/link";
// import {
//   getPublicProductById,
//   PublicProduct,
// } from "@/services/product.service";
// import { useSession } from "@/lib/auth-client";
// import { useRouter } from "next/navigation";
// import { toast } from "react-toastify";

// export default function ProductDetailsPage() {
//   const params = useParams();
//   const productId = params.productId as string;

//   const [product, setProduct] = useState<PublicProduct | null>(null);
//   const [selectedImage, setSelectedImage] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const router = useRouter();
//   const { data: session, isPending } = useSession();

// const handlePurchase = () => {
//   if (isPending) return;

//   if (!session?.user) {
//     router.push(
//       `/login?callbackURL=${encodeURIComponent(
//         `/explore-product/${productId}`
//       )}`
//     );
//     return;
//   }

//   if (session.user.role !== "buyer") {
//     toast.error("Only buyers can purchase products.");
//     return;
//   }

//   // Cart and checkout will be connected next.
// };


//   useEffect(() => {
//     const fetchProduct = async () => {
//       try {
//         const data = await getPublicProductById(productId);
//         setProduct(data);
//         setSelectedImage(data.thumbnail);
//       } catch (err) {
//         setError(
//           err instanceof Error ? err.message : "Failed to load product"
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProduct();
//   }, [productId]);

//   const formatFileSize = (size: number) => {
//     if (size < 1024) return `${size} Bytes`;
//     if (size < 1024 * 1024) return `${(size / 1024).toFixed(2)} KB`;
//     return `${(size / (1024 * 1024)).toFixed(2)} MB`;
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-[#0B0B12] px-5 py-20 text-center text-gray-400">
//         Loading product details...
//       </div>
//     );
//   }

//   if (error || !product) {
//     return (
//       <div className="min-h-screen bg-[#0B0B12] px-5 py-20 text-center">
//         <p className="text-red-400">{error || "Product not found"}</p>
//         <Link href="/explore-product" className="mt-4 inline-block text-purple-400 hover:text-purple-300">
//           Back to Explore Products
//         </Link>
//       </div>
//     );
//   }

//   const hasDiscount =
//     product.discountPrice != null &&
//     product.discountPrice < product.regularPrice;

//   const images = [
//     product.thumbnail,
//     ...(product.previewImages || []),
//   ];

//   return (
//     <main className="min-h-screen bg-[#0B0B12] px-5 py-10">
//       <div className="mx-auto max-w-7xl">
//         <Link
//           href="/explore-product"
//           className="mb-8 inline-flex text-sm text-gray-400 transition hover:text-purple-400"
//         >
//           ← Back to Explore Products
//         </Link>

//         <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
//           {/* Product Images */}
//           <section>
//             <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#151522]">
//               <img
//                 src={selectedImage || product.thumbnail}
//                 alt={product.name}
//                 className="aspect-[5/4] w-full object-cover"
//               />
//             </div>

//             {images.length > 1 && (
//               <div className="mt-4 grid grid-cols-4 gap-3">
//                 {images.map((image, index) => (
//                   <button
//                     key={`${image}-${index}`}
//                     onClick={() => setSelectedImage(image)}
//                     className={`overflow-hidden rounded-lg border-2 ${
//                       selectedImage === image
//                         ? "border-purple-500"
//                         : "border-white/10"
//                     }`}
//                   >
//                     <img
//                       src={image}
//                       alt={`${product.name} preview ${index + 1}`}
//                       className="aspect-square w-full object-cover"
//                     />
//                   </button>
//                 ))}
//               </div>
//             )}
//           </section>

//           {/* Product Information */}
//           <section>
//             <p className="mb-3 text-sm font-medium text-purple-400">
//               {product.category}
//             </p>

//             <h1 className="text-3xl font-bold text-white sm:text-4xl">
//               {product.name}
//             </h1>

//             <p className="mt-4 text-gray-400">
//               {product.shortDescription}
//             </p>

//             <div className="mt-5 flex items-center gap-3">
//               <span className="text-sm text-gray-400">Sold by</span>
//               <Link
//                 href={`/seller/${product.sellerId}`}
//                 className="font-medium text-purple-400 transition hover:text-purple-300"
//               >
//                 {product.seller?.name || "Unknown Seller"}
//               </Link>
//             </div>

//             {/* Pricing */}
//             <div className="mt-7 flex items-center gap-3">
//               {hasDiscount ? (
//                 <>
//                   <span className="text-3xl font-bold text-white">
//                     ${product.discountPrice!.toFixed(2)}
//                   </span>
//                   <span className="text-lg text-gray-500 line-through">
//                     ${product.regularPrice.toFixed(2)}
//                   </span>
//                   <span className="rounded-md bg-purple-500/15 px-2 py-1 text-sm text-purple-400">
//                     {Math.round(
//                       ((product.regularPrice - product.discountPrice!) /
//                         product.regularPrice) *
//                         100
//                     )}% OFF
//                   </span>
//                 </>
//               ) : (
//                 <span className="text-3xl font-bold text-white">
//                   ${product.regularPrice.toFixed(2)}
//                 </span>
//               )}
//             </div>

//             {/* Rating */}
//             <p className="mt-4 text-sm text-gray-500">
//               Not rated yet
//             </p>

//             {/* Product Information */}
//             <div className="mt-7 grid grid-cols-2 gap-4 rounded-xl border border-white/10 bg-[#151522] p-5">
//               <div>
//                 <p className="text-xs text-gray-500">File Type</p>
//                 <p className="mt-1 font-medium text-white">
//                   {product.fileType}
//                 </p>
//               </div>

//               <div>
//                 <p className="text-xs text-gray-500">File Size</p>
//                 <p className="mt-1 font-medium text-white">
//                   {formatFileSize(product.fileSize)}
//                 </p>
//               </div>

//               <div>
//                 <p className="text-xs text-gray-500">Last Updated</p>
//                 <p className="mt-1 font-medium text-white">
//                   {new Date(product.updatedAt || product.createdAt).toLocaleDateString()}
//                 </p>
//               </div>

//               <div>
//                 <p className="text-xs text-gray-500">Category</p>
//                 <p className="mt-1 font-medium text-white">
//                   {product.category}
//                 </p>
//               </div>
//             </div>

//             {/* Tags */}
//             {product.tags?.length > 0 && (
//               <div className="mt-6">
//                 <h3 className="mb-3 font-semibold text-white">Tags</h3>
//                 <div className="flex flex-wrap gap-2">
//                   {product.tags.map((tag) => (
//                     <span
//                       key={tag}
//                       className="rounded-full border border-white/10 bg-[#151522] px-3 py-1.5 text-xs text-gray-300"
//                     >
//                       {tag}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </section>
//         </div>

//         {/* Full Description */}
//         <section className="mt-12 rounded-2xl border border-white/10 bg-[#151522] p-6 sm:p-8">
//           <h2 className="mb-4 text-xl font-bold text-white">
//             About This Product
//           </h2>
//           <p className="whitespace-pre-line leading-7 text-gray-400">
//             {product.description}
//           </p>
//         </section>
//       </div>
//     </main>
//   );
// }



// "use client";

// import { useEffect, useState } from "react";
// import { useParams } from "next/navigation";
// import Link from "next/link";
// import {
//   getPublicProductById,
//   PublicProduct,
// } from "@/services/product.service";
// import BuyNowButton from "../BuyNowButton";
// import AddToCartButton from "../AddToCartButton";


// export default function ProductDetailsPage() {
//   const params = useParams();
//   const productId = params.productId as string;

//   const [product, setProduct] = useState<PublicProduct | null>(null);
//   const [selectedImage, setSelectedImage] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchProduct = async () => {
//       try {
//         const data = await getPublicProductById(productId);
//         setProduct(data);
//         setSelectedImage(data.thumbnail);
//       } catch (err) {
//         setError(
//           err instanceof Error ? err.message : "Failed to load product"
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProduct();
//   }, [productId]);

//   const formatFileSize = (size: number) => {
//     if (size < 1024) return `${size} Bytes`;
//     if (size < 1024 * 1024) return `${(size / 1024).toFixed(2)} KB`;
//     return `${(size / (1024 * 1024)).toFixed(2)} MB`;
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-[#0B0B12] px-5 py-20 text-center text-gray-400">
//         Loading product details...
//       </div>
//     );
//   }

//   if (error || !product) {
//     return (
//       <div className="min-h-screen bg-[#0B0B12] px-5 py-20 text-center">
//         <p className="text-red-400">{error || "Product not found"}</p>
//         <Link
//           href="/explore-product"
//           className="mt-4 inline-block text-purple-400 hover:text-purple-300"
//         >
//           Back to Explore Products
//         </Link>
//       </div>
//     );
//   }

//   const hasDiscount =
//     product.discountPrice != null &&
//     product.discountPrice < product.regularPrice;

//   const images = [
//     product.thumbnail,
//     ...(product.previewImages || []),
//   ];

//   return (
//     <main className="min-h-screen bg-[#0B0B12] px-5 py-10">
//       <div className="mx-auto max-w-7xl">
//         <Link
//           href="/explore-product"
//           className="mb-8 inline-flex text-sm text-gray-400 transition hover:text-purple-400"
//         >
//           ← Back to Explore Products
//         </Link>

//         <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
//           {/* Product Images */}
//           <section>
//             <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#151522]">
//               <img
//                 src={selectedImage || product.thumbnail}
//                 alt={product.name}
//                 className="aspect-[5/4] w-full object-cover"
//               />
//             </div>

//             {images.length > 1 && (
//               <div className="mt-4 grid grid-cols-4 gap-3">
//                 {images.map((image, index) => (
//                   <button
//                     key={`${image}-${index}`}
//                     onClick={() => setSelectedImage(image)}
//                     className={`overflow-hidden rounded-lg border-2 ${
//                       selectedImage === image
//                         ? "border-purple-500"
//                         : "border-white/10"
//                     }`}
//                   >
//                     <img
//                       src={image}
//                       alt={`${product.name} preview ${index + 1}`}
//                       className="aspect-square w-full object-cover"
//                     />
//                   </button>
//                 ))}
//               </div>
//             )}
//           </section>

//           {/* Product Information */}
//           <section>
//             <p className="mb-3 text-sm font-medium text-purple-400">
//               {product.category}
//             </p>

//             <h1 className="text-3xl font-bold text-white sm:text-4xl">
//               {product.name}
//             </h1>

//             <p className="mt-4 text-gray-400">
//               {product.shortDescription}
//             </p>

//             <div className="mt-5 flex items-center gap-3">
//               <span className="text-sm text-gray-400">Sold by</span>
//               <Link
//                 href={`/seller/${product.sellerId}`}
//                 className="font-medium text-purple-400 transition hover:text-purple-300"
//               >
//                 {product.seller?.name || "Unknown Seller"}
//               </Link>
//             </div>

//             {/* Pricing */}
//             <div className="mt-7 flex items-center gap-3">
//               {hasDiscount ? (
//                 <>
//                   <span className="text-3xl font-bold text-white">
//                     ${product.discountPrice!.toFixed(2)}
//                   </span>
//                   <span className="text-lg text-gray-500 line-through">
//                     ${product.regularPrice.toFixed(2)}
//                   </span>
//                   <span className="rounded-md bg-purple-500/15 px-2 py-1 text-sm text-purple-400">
//                     {Math.round(
//                       ((product.regularPrice - product.discountPrice!) /
//                         product.regularPrice) *
//                         100
//                     )}
//                     % OFF
//                   </span>
//                 </>
//               ) : (
//                 <span className="text-3xl font-bold text-white">
//                   ${product.regularPrice.toFixed(2)}
//                 </span>
//               )}
//             </div>

//             {/* Rating */}
//             <p className="mt-4 text-sm text-gray-500">
//               Not rated yet
//             </p>

//             {/* Purchase Actions */}
//             <div className="mt-6 flex flex-col gap-3 sm:flex-row">
//               <BuyNowButton productId={product._id} />
//               <AddToCartButton productId={product._id} />
//             </div>

//             {/* Product Information */}
//             <div className="mt-7 grid grid-cols-2 gap-4 rounded-xl border border-white/10 bg-[#151522] p-5">
//               <div>
//                 <p className="text-xs text-gray-500">File Type</p>
//                 <p className="mt-1 font-medium text-white">
//                   {product.fileType}
//                 </p>
//               </div>

//               <div>
//                 <p className="text-xs text-gray-500">File Size</p>
//                 <p className="mt-1 font-medium text-white">
//                   {formatFileSize(product.fileSize)}
//                 </p>
//               </div>

//               <div>
//                 <p className="text-xs text-gray-500">Last Updated</p>
//                 <p className="mt-1 font-medium text-white">
//                   {new Date(
//                     product.updatedAt || product.createdAt
//                   ).toLocaleDateString()}
//                 </p>
//               </div>

//               <div>
//                 <p className="text-xs text-gray-500">Category</p>
//                 <p className="mt-1 font-medium text-white">
//                   {product.category}
//                 </p>
//               </div>
//             </div>

//             {/* Tags */}
//             {product.tags?.length > 0 && (
//               <div className="mt-6">
//                 <h3 className="mb-3 font-semibold text-white">Tags</h3>
//                 <div className="flex flex-wrap gap-2">
//                   {product.tags.map((tag) => (
//                     <span
//                       key={tag}
//                       className="rounded-full border border-white/10 bg-[#151522] px-3 py-1.5 text-xs text-gray-300"
//                     >
//                       {tag}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </section>
//         </div>

//         {/* Full Description */}
//         <section className="mt-12 rounded-2xl border border-white/10 bg-[#151522] p-6 sm:p-8">
//           <h2 className="mb-4 text-xl font-bold text-white">
//             About This Product
//           </h2>
//           <p className="whitespace-pre-line leading-7 text-gray-400">
//             {product.description}
//           </p>
//         </section>
//       </div>
//     </main>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  getPublicProductById,
  downloadProduct,
  PublicProduct,
} from "@/services/product.service";
import { checkProductPurchase } from "@/services/order.service";
import {
  createReview,
  deleteReview,
  getProductRatingSummary,
  getProductReviews,
  updateReview,
  type BuyerReview,
  type RatingSummary,
} from "@/services/review.service";
import BuyNowButton from "../BuyNowButton";
import AddToCartButton from "../AddToCartButton";
import { useSession } from "@/lib/auth-client";
import { toast } from "react-toastify";

export default function ProductDetailsPage() {
  const params = useParams();
  const productId = params.productId as string;

  const { data: session, isPending } = useSession();

  const [product, setProduct] = useState<PublicProduct | null>(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isPurchased, setIsPurchased] = useState(false);
  const [checkingPurchase, setCheckingPurchase] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);

  const [reviews, setReviews] = useState<BuyerReview[]>([]);
  const [ratingSummary, setRatingSummary] = useState<RatingSummary | null>(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [isEditingReview, setIsEditingReview] = useState(false);
  const [savingReview, setSavingReview] = useState(false);

  const loadReviewsData = async () => {
    try {
      const [summaryData, reviewsData] = await Promise.all([
        getProductRatingSummary(productId),
        getProductReviews(productId),
      ]);
      setRatingSummary(summaryData);
      setReviews(reviewsData);
    } catch (err) {
      console.error("Failed to load reviews:", err);
    }
  };

  // Fetch Product & Reviews
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const [data] = await Promise.all([
          getPublicProductById(productId),
          loadReviewsData(),
        ]);
        setProduct(data);
        setSelectedImage(data.thumbnail);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load product"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  // Check Purchase Status
  useEffect(() => {
    if (isPending) return;

    const checkPurchase = async () => {
      setCheckingPurchase(true);
      setIsPurchased(false);

      if (!session?.user || session.user.role !== "buyer") {
        setCheckingPurchase(false);
        return;
      }

      try {
        const purchased = await checkProductPurchase(
          productId,
          session.user.id
        );

        setIsPurchased(purchased);
      } catch (error) {
        console.error("Failed to check purchase:", error);
      } finally {
        setCheckingPurchase(false);
      }
    };

    checkPurchase();
  }, [productId, session?.user?.id, session?.user?.role, isPending]);

  // Download Product
  const handleDownload = async () => {
    if (!session?.user) return;

    try {
      setIsDownloading(true);

      const result = await downloadProduct(
        productId,
        session.user.id
      );

      window.open(result.downloadUrl, "_blank", "noopener,noreferrer");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Download failed"
      );
    } finally {
      setIsDownloading(false);
    }
  };

  const myReview = session?.user?.id
    ? reviews.find((review) => review.buyerId === session.user.id)
    : undefined;

  const canReview =
    Boolean(session?.user?.id) &&
    session?.user?.role === "buyer" &&
    isPurchased &&
    session?.user?.id !== product?.sellerId;

  const handleSaveReview = async () => {
    if (!session?.user?.id || !reviewComment.trim()) {
      toast.error("Please write a review comment.");
      return;
    }

    try {
      setSavingReview(true);

      if (myReview) {
        await updateReview(myReview._id, {
          buyerId: session.user.id,
          rating: reviewRating,
          comment: reviewComment.trim(),
        });
        toast.success("Review updated successfully!");
      } else {
        await createReview({
          buyerId: session.user.id,
          productId,
          rating: reviewRating,
          comment: reviewComment.trim(),
        });
        toast.success("Review submitted successfully!");
      }

      setIsEditingReview(false);
      setReviewComment("");
      setReviewRating(5);
      await loadReviewsData();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to save review"
      );
    } finally {
      setSavingReview(false);
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    if (!session?.user?.id) return;

    try {
      setSavingReview(true);
      await deleteReview(reviewId, session.user.id);
      setIsEditingReview(false);
      setReviewComment("");
      setReviewRating(5);
      toast.success("Review deleted successfully!");
      await loadReviewsData();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to delete review"
      );
    } finally {
      setSavingReview(false);
    }
  };

  const formatFileSize = (size: number) => {
    if (size < 1024) return `${size} Bytes`;
    if (size < 1024 * 1024) return `${(size / 1024).toFixed(2)} KB`;
    return `${(size / (1024 * 1024)).toFixed(2)} MB`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0B12] px-5 py-20 text-center text-gray-400">
        Loading product details...
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-[#0B0B12] px-5 py-20 text-center">
        <p className="text-red-400">{error || "Product not found"}</p>
        <Link
          href="/explore-product"
          className="mt-4 inline-block text-purple-400 hover:text-purple-300"
        >
          Back to Explore Products
        </Link>
      </div>
    );
  }

  const hasDiscount =
    product.discountPrice != null &&
    product.discountPrice < product.regularPrice;

  const images = [
    product.thumbnail,
    ...(product.previewImages || []),
  ];

  return (
    <main className="min-h-screen bg-[#0B0B12] px-5 py-10">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/explore-product"
          className="mb-8 inline-flex text-sm text-gray-400 transition hover:text-purple-400"
        >
          ← Back to Explore Products
        </Link>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Product Images */}
          <section>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#151522]">
              <img
                src={selectedImage || product.thumbnail}
                alt={product.name}
                className="aspect-[5/4] w-full object-cover"
              />
            </div>

            {images.length > 1 && (
              <div className="mt-4 grid grid-cols-4 gap-3">
                {images.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    onClick={() => setSelectedImage(image)}
                    className={`overflow-hidden rounded-lg border-2 ${
                      selectedImage === image
                        ? "border-purple-500"
                        : "border-white/10"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} preview ${index + 1}`}
                      className="aspect-square w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* Product Information */}
          <section>
            <p className="mb-3 text-sm font-medium text-purple-400">
              {product.category}
            </p>

            <h1 className="text-3xl font-bold text-white sm:text-4xl">
              {product.name}
            </h1>

            <p className="mt-4 text-gray-400">
              {product.shortDescription}
            </p>

            <div className="mt-5 flex items-center gap-3">
              <span className="text-sm text-gray-400">Sold by</span>
              <Link
                href={`/seller/${product.sellerId}`}
                className="font-medium text-purple-400 transition hover:text-purple-300"
              >
                {product.seller?.name || "Unknown Seller"}
              </Link>
            </div>

            {/* Pricing */}
            <div className="mt-7 flex items-center gap-3">
              {hasDiscount ? (
                <>
                  <span className="text-3xl font-bold text-white">
                    ${product.discountPrice!.toFixed(2)}
                  </span>
                  <span className="text-lg text-gray-500 line-through">
                    ${product.regularPrice.toFixed(2)}
                  </span>
                  <span className="rounded-md bg-purple-500/15 px-2 py-1 text-sm text-purple-400">
                    {Math.round(
                      ((product.regularPrice - product.discountPrice!) /
                        product.regularPrice) *
                        100
                    )}
                    % OFF
                  </span>
                </>
              ) : (
                <span className="text-3xl font-bold text-white">
                  ${product.regularPrice.toFixed(2)}
                </span>
              )}
            </div>

            {/* Rating */}
            <div className="mt-4 flex items-center gap-2 text-sm">
              {ratingSummary && ratingSummary.totalReviews > 0 ? (
                <>
                  <span className="text-yellow-400">
                    {"★".repeat(Math.round(ratingSummary.averageRating))}
                    <span className="text-gray-600">
                      {"★".repeat(5 - Math.round(ratingSummary.averageRating))}
                    </span>
                  </span>
                  <span className="font-semibold text-white">
                    {ratingSummary.averageRating.toFixed(1)}
                  </span>
                  <span className="text-gray-400">
                    ({ratingSummary.totalReviews}{" "}
                    {ratingSummary.totalReviews === 1 ? "review" : "reviews"})
                  </span>
                </>
              ) : (
                <span className="text-gray-500">Not rated yet</span>
              )}
            </div>

            {/* Purchase and Download Actions */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              {isPending || checkingPurchase ? (
                <p className="text-sm text-gray-400">
                  Checking purchase status...
                </p>
              ) : isPurchased ? (
                <button
                  onClick={handleDownload}
                  disabled={isDownloading}
                  className="rounded-lg bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isDownloading
                    ? "Preparing Download..."
                    : "Download Product"}
                </button>
              ) : (
                <>
                  <BuyNowButton productId={product._id} />
                  <AddToCartButton productId={product._id} />
                </>
              )}
            </div>

            {/* Product Information */}
            <div className="mt-7 grid grid-cols-2 gap-4 rounded-xl border border-white/10 bg-[#151522] p-5">
              <div>
                <p className="text-xs text-gray-500">File Type</p>
                <p className="mt-1 font-medium text-white">
                  {product.fileType}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">File Size</p>
                <p className="mt-1 font-medium text-white">
                  {formatFileSize(product.fileSize)}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Last Updated</p>
                <p className="mt-1 font-medium text-white">
                  {new Date(
                    product.updatedAt || product.createdAt
                  ).toLocaleDateString()}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Category</p>
                <p className="mt-1 font-medium text-white">
                  {product.category}
                </p>
              </div>
            </div>

            {/* Tags */}
            {product.tags?.length > 0 && (
              <div className="mt-6">
                <h3 className="mb-3 font-semibold text-white">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-[#151522] px-3 py-1.5 text-xs text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Full Description */}
        <section className="mt-12 rounded-2xl border border-white/10 bg-[#151522] p-6 sm:p-8">
          <h2 className="mb-4 text-xl font-bold text-white">
            About This Product
          </h2>
          <p className="whitespace-pre-line leading-7 text-gray-400">
            {product.description}
          </p>
        </section>

        {/* Verified Customer Reviews */}
        <section className="mt-8 rounded-2xl border border-white/10 bg-[#151522] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-white">
                Customer Reviews
              </h2>
              <p className="mt-1 text-sm text-gray-400">
                {ratingSummary && ratingSummary.totalReviews > 0
                  ? `${ratingSummary.averageRating.toFixed(1)} out of 5 based on ${ratingSummary.totalReviews} verified ${
                      ratingSummary.totalReviews === 1 ? "review" : "reviews"
                    }`
                  : "Verified purchaser reviews"}
              </p>
            </div>
          </div>

          {/* Review Form for Eligible Buyers */}
          {canReview && (!myReview || isEditingReview) && (
            <div className="mt-6 rounded-xl border border-white/10 bg-[#0B0B12] p-5">
              <h3 className="font-semibold text-white">
                {myReview ? "Update Your Review" : "Write a Review"}
              </h3>

              <div className="mt-3 flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setReviewRating(star)}
                    className={`text-2xl transition ${
                      star <= reviewRating ? "text-yellow-400" : "text-gray-600"
                    }`}
                  >
                    ★
                  </button>
                ))}
              </div>

              <textarea
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                rows={3}
                placeholder="Share your experience with this digital product..."
                className="mt-3 w-full rounded-lg border border-white/10 bg-[#151522] p-3 text-sm text-white placeholder-gray-500 outline-none focus:border-purple-500"
              />

              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleSaveReview}
                  disabled={savingReview || !reviewComment.trim()}
                  className="rounded-lg bg-purple-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-purple-700 disabled:opacity-50"
                >
                  {savingReview
                    ? "Saving..."
                    : myReview
                      ? "Save Changes"
                      : "Submit Review"}
                </button>

                {isEditingReview && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditingReview(false);
                      setReviewComment("");
                    }}
                    disabled={savingReview}
                    className="rounded-lg border border-white/10 px-4 py-2 text-sm text-gray-300 hover:bg-white/5"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Reviews List */}
          {reviews.length === 0 ? (
            <p className="mt-6 text-sm text-gray-500">
              No reviews yet.{" "}
              {canReview
                ? "Be the first verified buyer to review this product!"
                : ""}
            </p>
          ) : (
            <div className="mt-6 space-y-4">
              {reviews.map((review) => {
                const isOwnReview = session?.user?.id === review.buyerId;
                return (
                  <div
                    key={review._id}
                    className="rounded-xl border border-white/10 bg-[#0B0B12] p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="font-medium text-white">
                          {review.buyer?.name || "Verified Buyer"}
                        </p>
                        <p className="text-xs text-gray-500">
                          {new Date(review.createdAt).toLocaleDateString()}
                        </p>
                      </div>

                      <div className="text-sm text-yellow-400">
                        {"★".repeat(review.rating)}
                        <span className="text-gray-600">
                          {"★".repeat(5 - review.rating)}
                        </span>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-6 text-gray-300">
                      {review.comment}
                    </p>

                    {isOwnReview && !isEditingReview && (
                      <div className="mt-4 flex gap-3 border-t border-white/10 pt-3">
                        <button
                          type="button"
                          onClick={() => {
                            setIsEditingReview(true);
                            setReviewRating(review.rating);
                            setReviewComment(review.comment);
                          }}
                          className="text-xs font-medium text-purple-400 hover:text-purple-300"
                        >
                          Edit Review
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteReview(review._id)}
                          disabled={savingReview}
                          className="text-xs font-medium text-red-400 hover:text-red-300 disabled:opacity-50"
                        >
                          Delete Review
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

