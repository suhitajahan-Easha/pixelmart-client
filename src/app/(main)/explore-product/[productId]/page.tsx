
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

  // Fetch Product
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await getPublicProductById(productId);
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

      window.location.href = result.downloadUrl;
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Download failed"
      );
      setIsDownloading(false);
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
            <p className="mt-4 text-sm text-gray-500">
              Not rated yet
            </p>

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
      </div>
    </main>
  );
}

