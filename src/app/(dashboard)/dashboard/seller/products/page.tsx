
// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import {
//   PackagePlus,
//   RefreshCw,
//   Eye,
//   Pencil,
//   Trash2,
//   Package,
// } from "lucide-react";
// import { toast } from "react-toastify";

// import { authClient } from "@/lib/auth-client";
// import {
//   getSellerProducts,
//   type Product,
// } from "@/services/product.service";

// export default function MyProductsPage() {
//   const { data: session, isPending } = authClient.useSession();

//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);

//   const sellerId = session?.user?.id;

//   const fetchProducts = async () => {
//     if (!sellerId) return;

//     try {
//       setLoading(true);
//       const data = await getSellerProducts(sellerId);
//       setProducts(data);
//     } catch (error) {
//       toast.error(
//         error instanceof Error
//           ? error.message
//           : "Failed to load products"
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (isPending) return;

//     if (sellerId) {
//       fetchProducts();
//     } else {
//       setLoading(false);
//     }
//   }, [isPending, sellerId]);

//   const formatDate = (date: string) => {
//     return new Date(date).toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//     });
//   };

//   const getStatusStyle = (status: Product["status"]) => {
//     switch (status) {
//       case "approved":
//         return "bg-green-500/10 text-green-400 border-green-500/20";
//       case "rejected":
//         return "bg-red-500/10 text-red-400 border-red-500/20";
//       default:
//         return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
//     }
//   };

//   const handleAction = (action: string) => {
//     toast.info(`${action} functionality will be connected next.`);
//   };

//   const pendingCount = products.filter(
//     (product) => product.status === "pending"
//   ).length;

//   const approvedCount = products.filter(
//     (product) => product.status === "approved"
//   ).length;

//   const rejectedCount = products.filter(
//     (product) => product.status === "rejected"
//   ).length;

//   if (isPending || loading) {
//     return (
//       <div className="flex min-h-[400px] items-center justify-center">
//         <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#8B5CF6] border-t-transparent" />
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen space-y-6 bg-[#0B0B12] p-4 text-white sm:p-6 lg:p-8">

//       {/* Header */}
//       <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//         <div>
//           <h1 className="text-2xl font-bold tracking-tight text-white">
//             My Products
//           </h1>
//           <p className="mt-1 text-sm text-[#A1A1AA]">
//             Manage and track all your digital products.
//           </p>
//         </div>

//         <Link
//           href="/dashboard/seller/products/add"
//           className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#8B5CF6] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#7C3AED]"
//         >
//           <PackagePlus size={18} />
//           Add New Product
//         </Link>
//       </div>

//       {/* Statistics */}
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
//         <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-5">
//           <div className="flex items-center justify-between">
//             <p className="text-sm text-[#A1A1AA]">Total Products</p>
//             <div className="rounded-lg bg-[#2D1B69] p-2">
//               <Package size={19} className="text-[#C4B5FD]" />
//             </div>
//           </div>
//           <h2 className="mt-4 text-3xl font-bold text-white">
//             {products.length}
//           </h2>
//           <p className="mt-1 text-xs text-[#71717A]">
//             All submitted products
//           </p>
//         </div>

//         <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-5">
//           <p className="text-sm text-[#A1A1AA]">Pending</p>
//           <h2 className="mt-4 text-3xl font-bold text-yellow-400">
//             {pendingCount}
//           </h2>
//           <p className="mt-1 text-xs text-[#71717A]">
//             Waiting for approval
//           </p>
//         </div>

//         <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-5">
//           <p className="text-sm text-[#A1A1AA]">Approved</p>
//           <h2 className="mt-4 text-3xl font-bold text-green-400">
//             {approvedCount}
//           </h2>
//           <p className="mt-1 text-xs text-[#71717A]">
//             Available for sale
//           </p>
//         </div>

//         <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-5">
//           <p className="text-sm text-[#A1A1AA]">Rejected</p>
//           <h2 className="mt-4 text-3xl font-bold text-red-400">
//             {rejectedCount}
//           </h2>
//           <p className="mt-1 text-xs text-[#71717A]">
//             Needs your attention
//           </p>
//         </div>
//       </div>

//       {/* Products Table */}
//       <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#151522]">

//         <div className="flex flex-col justify-between gap-3 border-b border-white/[0.08] p-5 sm:flex-row sm:items-center">
//           <div>
//             <h2 className="font-semibold text-white">Product List</h2>
//             <p className="mt-1 text-xs text-[#71717A]">
//               View and manage your submitted products.
//             </p>
//           </div>

//           <button
//             onClick={fetchProducts}
//             className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-[#0B0B12] px-4 py-2 text-sm text-[#A1A1AA] transition hover:border-[#8B5CF6]/40 hover:text-white"
//           >
//             <RefreshCw size={16} />
//             Refresh
//           </button>
//         </div>

//         {products.length === 0 ? (
//           <div className="px-5 py-16 text-center">
//             <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#2D1B69]">
//               <PackagePlus size={30} className="text-[#C4B5FD]" />
//             </div>

//             <h3 className="mt-5 font-semibold text-white">
//               No products found
//             </h3>

//             <p className="mt-2 text-sm text-[#A1A1AA]">
//               You haven't added any products yet.
//             </p>

//             <Link
//               href="/dashboard/seller/products/add"
//               className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#8B5CF6] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#7C3AED]"
//             >
//               <PackagePlus size={17} />
//               Add Your First Product
//             </Link>
//           </div>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="w-full min-w-[1150px] text-left text-sm">
//               <thead className="bg-[#0B0B12] text-xs uppercase tracking-wider text-[#71717A]">
//                 <tr>
//                   <th className="px-5 py-4 font-medium">Product</th>
//                   <th className="px-5 py-4 font-medium">Category</th>
//                   <th className="px-5 py-4 font-medium">Price</th>
//                   <th className="px-5 py-4 font-medium">Sales</th>
//                   <th className="px-5 py-4 font-medium">Rating</th>
//                   <th className="px-5 py-4 font-medium">Status</th>
//                   <th className="px-5 py-4 font-medium">Created Date</th>
//                   <th className="px-5 py-4 text-center font-medium">Actions</th>
//                 </tr>
//               </thead>

//               <tbody className="divide-y divide-white/[0.06]">
//                 {products.map((product) => (
//                   <tr
//                     key={product._id}
//                     className="transition hover:bg-white/[0.02]"
//                   >
//                     {/* Product */}
//                     <td className="px-5 py-4">
//                       <div className="flex items-center gap-3">
//                         <img
//                           src={product.thumbnail}
//                           alt={product.name}
//                           className="h-12 w-12 rounded-lg border border-white/[0.08] object-cover"
//                         />

//                         <div className="max-w-[180px]">
//                           <p className="truncate font-medium text-white">
//                             {product.name}
//                           </p>
//                         </div>
//                       </div>
//                     </td>

//                     {/* Category */}
//                     <td className="px-5 py-4 text-[#A1A1AA]">
//                       {product.category}
//                     </td>

//                     {/* Price */}
//                     <td className="px-5 py-4 font-semibold text-white">
//                       ${product.discountPrice ?? product.regularPrice}
//                     </td>

//                     {/* Sales */}
//                     <td className="px-5 py-4 text-[#A1A1AA]">
//                       {product.sales ?? 0}
//                     </td>

//                     {/* Rating */}
//                     <td className="px-5 py-4 text-[#A1A1AA]">
//                       {product.rating ?? "—"}
//                     </td>

//                     {/* Status */}
//                     <td className="px-5 py-4">
//                       <span
//                         className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium capitalize ${getStatusStyle(product.status)}`}
//                       >
//                         {product.status}
//                       </span>
//                     </td>

//                     {/* Created Date */}
//                     <td className="px-5 py-4 whitespace-nowrap text-[#A1A1AA]">
//                       {formatDate(product.createdAt)}
//                     </td>

//                     {/* Actions */}
//                     <td className="px-5 py-4">
//                       <div className="flex items-center justify-center gap-2">
//                         <button
//                           onClick={() => handleAction("View")}
//                           title="View details"
//                           className="rounded-lg border border-white/[0.08] bg-[#0B0B12] p-2 text-[#A1A1AA] transition hover:border-[#8B5CF6]/40 hover:bg-[#2D1B69] hover:text-[#C4B5FD]"
//                         >
//                           <Eye size={16} />
//                         </button>

//                         <button
//                           onClick={() => handleAction("Edit")}
//                           title="Edit product"
//                           className="rounded-lg border border-white/[0.08] bg-[#0B0B12] p-2 text-[#A1A1AA] transition hover:border-[#8B5CF6]/40 hover:bg-[#2D1B69] hover:text-[#C4B5FD]"
//                         >
//                           <Pencil size={16} />
//                         </button>

//                         <button
//                           onClick={() => handleAction("Delete")}
//                           title="Delete product"
//                           className="rounded-lg border border-white/[0.08] bg-[#0B0B12] p-2 text-red-400 transition hover:border-red-500/40 hover:bg-red-500/10"
//                         >
//                           <Trash2 size={16} />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>

//       <p className="text-xs text-[#71717A]">
//         Sales and ratings will be updated when order and review functionality is connected.
//       </p>
//     </div>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  PackagePlus,
  RefreshCw,
  Eye,
  Pencil,
  Trash2,
  Package,
} from "lucide-react";
import { toast } from "react-toastify";

import { authClient } from "@/lib/auth-client";
import {
  getSellerProducts,
  type Product,
} from "@/services/product.service";
import DeleteProductModal from "./DeleteProductModal";
import EditProductModal from "./EditProductModal";



export default function MyProductsPage() {
  const { data: session, isPending } = authClient.useSession();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedProduct, setSelectedProduct] =
    useState<Product | null>(null);

  const [modalType, setModalType] =
    useState<"edit" | "delete" | null>(null);

  const sellerId = session?.user?.id;

  // Fetch seller products
  const fetchProducts = async () => {
    if (!sellerId) return;

    try {
      setLoading(true);

      const data = await getSellerProducts(sellerId);
      setProducts(data);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to load products"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isPending) return;

    if (sellerId) {
      fetchProducts();
    } else {
      setLoading(false);
    }
  }, [isPending, sellerId]);

  // Format date
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Status styles
  const getStatusStyle = (status: Product["status"]) => {
    switch (status) {
      case "approved":
        return "bg-green-500/10 text-green-400 border-green-500/20";

      case "rejected":
        return "bg-red-500/10 text-red-400 border-red-500/20";

      default:
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
    }
  };

  // Open edit modal
  const handleEdit = (product: Product) => {
    setSelectedProduct(product);
    setModalType("edit");
  };

  // Open delete modal
  const handleDelete = (product: Product) => {
    setSelectedProduct(product);
    setModalType("delete");
  };

  // Close modal
  const closeModal = () => {
    setSelectedProduct(null);
    setModalType(null);
  };

  // Statistics
  const pendingCount = products.filter(
    (product) => product.status === "pending"
  ).length;

  const approvedCount = products.filter(
    (product) => product.status === "approved"
  ).length;

  const rejectedCount = products.filter(
    (product) => product.status === "rejected"
  ).length;

  if (isPending || loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center bg-[#0B0B12]">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#8B5CF6] border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen space-y-6 bg-[#0B0B12] p-4 text-white sm:p-6 lg:p-8">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            My Products
          </h1>

          <p className="mt-1 text-sm text-[#A1A1AA]">
            Manage and track all your digital products.
          </p>
        </div>

        <Link
          href="/dashboard/seller/products/add"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#8B5CF6] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#7C3AED]"
        >
          <PackagePlus size={18} />
          Add New Product
        </Link>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {/* Total Products */}
        <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#A1A1AA]">
              Total Products
            </p>

            <div className="rounded-lg bg-[#2D1B69] p-2">
              <Package size={19} className="text-[#C4B5FD]" />
            </div>
          </div>

          <h2 className="mt-4 text-3xl font-bold text-white">
            {products.length}
          </h2>

          <p className="mt-1 text-xs text-[#71717A]">
            All submitted products
          </p>
        </div>

        {/* Pending */}
        <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-5">
          <p className="text-sm text-[#A1A1AA]">
            Pending
          </p>

          <h2 className="mt-4 text-3xl font-bold text-yellow-400">
            {pendingCount}
          </h2>

          <p className="mt-1 text-xs text-[#71717A]">
            Waiting for approval
          </p>
        </div>

        {/* Approved */}
        <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-5">
          <p className="text-sm text-[#A1A1AA]">
            Approved
          </p>

          <h2 className="mt-4 text-3xl font-bold text-green-400">
            {approvedCount}
          </h2>

          <p className="mt-1 text-xs text-[#71717A]">
            Available for sale
          </p>
        </div>

        {/* Rejected */}
        <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-5">
          <p className="text-sm text-[#A1A1AA]">
            Rejected
          </p>

          <h2 className="mt-4 text-3xl font-bold text-red-400">
            {rejectedCount}
          </h2>

          <p className="mt-1 text-xs text-[#71717A]">
            Needs your attention
          </p>
        </div>
      </div>

      {/* Products Table */}
      <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#151522]">

        {/* Table Header */}
        <div className="flex flex-col justify-between gap-3 border-b border-white/[0.08] p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-white">
              Product List
            </h2>

            <p className="mt-1 text-xs text-[#71717A]">
              View and manage your submitted products.
            </p>
          </div>

          <button
            onClick={fetchProducts}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-[#0B0B12] px-4 py-2 text-sm text-[#A1A1AA] transition hover:border-[#8B5CF6]/40 hover:text-white disabled:opacity-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {/* Empty State */}
        {products.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#2D1B69]">
              <PackagePlus size={30} className="text-[#C4B5FD]" />
            </div>

            <h3 className="mt-5 font-semibold text-white">
              No products found
            </h3>

            <p className="mt-2 text-sm text-[#A1A1AA]">
              You haven't added any products yet.
            </p>

            <Link
              href="/dashboard/seller/products/add"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#8B5CF6] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#7C3AED]"
            >
              <PackagePlus size={17} />
              Add Your First Product
            </Link>
          </div>
        ) : (
          /* Responsive Table */
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] text-left text-sm">

              <thead className="bg-[#0B0B12] text-xs uppercase tracking-wider text-[#71717A]">
                <tr>
                  <th className="px-5 py-4 font-medium">Product</th>
                  <th className="px-5 py-4 font-medium">Category</th>
                  <th className="px-5 py-4 font-medium">Price</th>
                  <th className="px-5 py-4 font-medium">Sales</th>
                  <th className="px-5 py-4 font-medium">Rating</th>
                  <th className="px-5 py-4 font-medium">Status</th>
                  <th className="px-5 py-4 font-medium">Created Date</th>
                  <th className="px-5 py-4 text-center font-medium">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/[0.06]">
                {products.map((product) => (
                  <tr
                    key={product._id}
                    className="transition hover:bg-white/[0.02]"
                  >
                    {/* Product */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.thumbnail}
                          alt={product.name}
                          className="h-12 w-12 rounded-lg border border-white/[0.08] object-cover"
                        />

                        <div className="max-w-[180px]">
                          <p className="truncate font-medium text-white">
                            {product.name}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-5 py-4 text-[#A1A1AA]">
                      {product.category}
                    </td>

                    {/* Price */}
                    <td className="px-5 py-4 font-semibold text-white">
                      ${product.discountPrice ?? product.regularPrice}
                    </td>

                    {/* Sales */}
                    <td className="px-5 py-4 text-[#A1A1AA]">
                      {product.sales ?? 0}
                    </td>

                    {/* Rating */}
                    <td className="px-5 py-4 text-[#A1A1AA]">
                      {product.rating ?? "—"}
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium capitalize ${getStatusStyle(product.status)}`}
                      >
                        {product.status}
                      </span>
                    </td>

                    {/* Created Date */}
                    <td className="whitespace-nowrap px-5 py-4 text-[#A1A1AA]">
                      {formatDate(product.createdAt)}
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">

                        {/* View */}
                        <button
                          onClick={() =>
                            toast.info("Product details coming soon.")
                          }
                          title="View details"
                          className="rounded-lg border border-white/[0.08] bg-[#0B0B12] p-2 text-[#A1A1AA] transition hover:border-[#8B5CF6]/40 hover:bg-[#2D1B69] hover:text-[#C4B5FD]"
                        >
                          <Eye size={16} />
                        </button>

                        {/* Edit */}
                        <button
                          onClick={() => handleEdit(product)}
                          title="Edit product"
                          className="rounded-lg border border-white/[0.08] bg-[#0B0B12] p-2 text-[#A1A1AA] transition hover:border-[#8B5CF6]/40 hover:bg-[#2D1B69] hover:text-[#C4B5FD]"
                        >
                          <Pencil size={16} />
                        </button>

                        {/* Delete */}
                        <button
                          onClick={() => handleDelete(product)}
                          title="Delete product"
                          className="rounded-lg border border-white/[0.08] bg-[#0B0B12] p-2 text-red-400 transition hover:border-red-500/40 hover:bg-red-500/10"
                        >
                          <Trash2 size={16} />
                        </button>

                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Footer Note */}
      <p className="text-xs text-[#71717A]">
        Sales and ratings will be updated when order and review functionality is connected.
      </p>

      {/* Edit Product Modal */}
      {selectedProduct && modalType === "edit" && (
        <EditProductModal
          product={selectedProduct}
          onClose={closeModal}
          onSuccess={fetchProducts}
        />
      )}

      {/* Delete Product Modal */}
      {selectedProduct && modalType === "delete" && (
        <DeleteProductModal
          productId={selectedProduct._id}
          sellerId={sellerId!}
          productName={selectedProduct.name}
          onClose={closeModal}
          onSuccess={fetchProducts}
        />
      )}

    </div>
  );
}

