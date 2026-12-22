
// "use client";

// import { useEffect, useMemo, useState } from "react";
// import { Search } from "lucide-react";

// import { authClient } from "@/lib/auth-client";
// import { getAllProducts, Product } from "@/services/product.service";


// type ProductFilter =
//   | "all"
//   | "pending"
//   | "approved"
//   | "rejected"
//   | "archived";

// const filters: ProductFilter[] = [
//   "all",
//   "pending",
//   "approved",
//   "rejected",
//   "archived",
// ];

// const statusStyles: Record<Product["status"], string> = {
//   pending: "bg-yellow-500/10 text-yellow-400",
//   approved: "bg-green-500/10 text-green-400",
//   rejected: "bg-red-500/10 text-red-400",
//   archived: "bg-gray-500/10 text-gray-400",
// };

// export default function AdminProductsPage() {
//   const { data: session, isPending } = authClient.useSession();

//   const [products, setProducts] = useState<Product[]>([]);
//   const [activeFilter, setActiveFilter] =
//     useState<ProductFilter>("all");
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const adminId = session?.user?.id;

//   useEffect(() => {
//     if (isPending) return;

//     if (!adminId) {
//       setError("Please sign in to continue.");
//       setLoading(false);
//       return;
//     }

//     const fetchProducts = async () => {
//       try {
//         setLoading(true);
//         setError("");

//         const data = await getAllProducts(adminId);
//         setProducts(data);
//       } catch (err) {
//         setError(
//           err instanceof Error
//             ? err.message
//             : "Failed to fetch products"
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, [adminId, isPending]);

//   const filteredProducts = useMemo(() => {
//     return products.filter((product) => {
//       const matchesStatus =
//         activeFilter === "all" ||
//         product.status === activeFilter;

//       const matchesSearch = product.name
//         .toLowerCase()
//         .includes(search.toLowerCase());

//       return matchesStatus && matchesSearch;
//     });
//   }, [products, activeFilter, search]);

//   if (isPending || loading) {
//     return (
//       <div className="flex min-h-[60vh] items-center justify-center bg-[#0B0B12] text-[#A1A1AA]">
//         Loading products...
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen space-y-6 bg-[#0B0B12] p-4 text-white sm:p-6">
//       {/* Page Header */}
//       <div>
//         <h1 className="text-2xl font-bold">
//           Product Management
//         </h1>
//         <p className="mt-1 text-sm text-[#A1A1AA]">
//           Manage and review all marketplace products.
//         </p>
//       </div>

//       {/* Search and Filters */}
//       <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-4">
//         <div className="relative">
//           <Search
//             size={18}
//             className="absolute left-3 top-1/2 -translate-y-1/2 text-[#71717A]"
//           />

//           <input
//             type="text"
//             placeholder="Search products by name..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             className="w-full rounded-lg border border-white/[0.08] bg-[#0B0B12] py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#8B5CF6]"
//           />
//         </div>

//         <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
//           {filters.map((filter) => (
//             <button
//               key={filter}
//               onClick={() => setActiveFilter(filter)}
//               className={`shrink-0 rounded-lg px-4 py-2 text-sm font-medium capitalize transition ${
//                 activeFilter === filter
//                   ? "bg-[#8B5CF6] text-white"
//                   : "bg-[#2D1B69]/40 text-[#A1A1AA] hover:bg-[#2D1B69]/70 hover:text-white"
//               }`}
//             >
//               {filter}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Error Message */}
//       {error && (
//         <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
//           {error}
//         </div>
//       )}

//       {/* Product Table */}
//       {!error && (
//         <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#151522]">
//           <div className="overflow-x-auto">
//             <table className="w-full min-w-[950px] text-left text-sm">
//               <thead className="border-b border-white/[0.08] bg-white/[0.02] text-[#A1A1AA]">
//                 <tr>
//                   <th className="px-5 py-4 font-medium">Product</th>
//                   <th className="px-5 py-4 font-medium">Seller</th>
//                   <th className="px-5 py-4 font-medium">Category</th>
//                   <th className="px-5 py-4 font-medium">Price</th>
//                   <th className="px-5 py-4 font-medium">Status</th>
//                   <th className="px-5 py-4 font-medium">Submission Date</th>
//                   <th className="px-5 py-4 font-medium">Actions</th>
//                 </tr>
//               </thead>

//               <tbody className="divide-y divide-white/[0.06]">
//                 {filteredProducts.length === 0 ? (
//                   <tr>
//                     <td
//                       colSpan={7}
//                       className="px-5 py-12 text-center text-[#A1A1AA]"
//                     >
//                       No products found.
//                     </td>
//                   </tr>
//                 ) : (
//                   filteredProducts.map((product) => (
//                     <tr
//                       key={product._id}
//                       className="transition hover:bg-white/[0.02]"
//                     >
//                       <td className="px-5 py-4 font-medium">
//                         {product.name}
//                       </td>

//                       <td className="px-5 py-4 text-[#A1A1AA]">
//                         {product.sellerId}
//                       </td>

//                       <td className="px-5 py-4 text-[#A1A1AA]">
//                         {product.category}
//                       </td>

//                       <td className="px-5 py-4">
//                         ${product.discountPrice ?? product.regularPrice}
//                       </td>

//                       <td className="px-5 py-4">
//                         <span
//                           className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${statusStyles[product.status]}`}
//                         >
//                           {product.status}
//                         </span>
//                       </td>

//                       <td className="px-5 py-4 text-[#A1A1AA]">
//                         {new Date(product.createdAt).toLocaleDateString()}
//                       </td>

//                       <td className="px-5 py-4">
//                         <div className="flex items-center gap-3">
//                           <button
//                             className="text-[#C4B5FD] hover:text-white"
//                           >
//                             View
//                           </button>

//                           {product.status === "pending" && (
//                             <>
//                               <button className="text-green-400 hover:text-green-300">
//                                 Approve
//                               </button>

//                               <button className="text-red-400 hover:text-red-300">
//                                 Reject
//                               </button>
//                             </>
//                           )}

//                           {product.status !== "archived" && (
//                             <button className="text-[#A1A1AA] hover:text-white">
//                               Archive
//                             </button>
//                           )}
//                         </div>
//                       </td>
//                     </tr>
//                   ))
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";

import { authClient } from "@/lib/auth-client";
import Pagination from "@/components/shared/Pagination";
import ProductActions from "./ProductActions";
import {
  getAllProducts,
  type Product,
  type ProductPagination,
  updateProductStatus,
} from "@/services/product.service";



type ProductFilter =
  | "all"
  | "pending"
  | "approved"
  | "rejected"
  | "archived";

const filters: ProductFilter[] = [
  "all",
  "pending",
  "approved",
  "rejected",
  "archived",
];

const statusStyles: Record<Product["status"], string> = {
  pending: "bg-yellow-500/10 text-yellow-400",
  approved: "bg-green-500/10 text-green-400",
  rejected: "bg-red-500/10 text-red-400",
  archived: "bg-gray-500/10 text-gray-400",
};

export default function AdminProductsPage() {
  const { data: session, isPending } = authClient.useSession();

  const [products, setProducts] = useState<Product[]>([]);
  const [pagination, setPagination] = useState<ProductPagination>({
    currentPage: 1,
    totalPages: 0,
    totalProducts: 0,
    limit: 8,
  });
  const [activeFilter, setActiveFilter] =
    useState<ProductFilter>("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [approvingId, setApprovingId] = useState<string | null>(null);

  const adminId = session?.user?.id;

  // Fetch paginated products
  useEffect(() => {
    if (isPending) return;

    if (!adminId) {
      setError("Please sign in to continue.");
      setLoading(false);
      return;
    }

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getAllProducts(adminId, {
          search,
          status: activeFilter,
          page,
          limit: 8,
        });
        setProducts(data.products);
        setPagination(data.pagination);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to fetch products"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [adminId, isPending, search, activeFilter, page]);

  // Approve product
  const handleApprove = async (product: Product) => {
    if (!adminId || approvingId) return;

    try {
      setApprovingId(product._id);
      setError("");

      await updateProductStatus(
        product._id,
        adminId,
        "approved"
      );

      setProducts((prev) =>
        prev.map((item) =>
          item._id === product._id
            ? {
                ...item,
                status: "approved",
                rejectionReason: "",
              }
            : item
        )
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to approve product"
      );
    } finally {
      setApprovingId(null);
    }
  };

  // Update product after Reject or Archive
  const handleProductUpdated = (updatedProduct: Product) => {
    setProducts((prev) =>
      prev.map((item) =>
        item._id === updatedProduct._id
          ? updatedProduct
          : item
      )
    );
  };

  // Remove product after Delete
  const handleProductDeleted = (productId: string) => {
    setProducts((prev) =>
      prev.filter((item) => item._id !== productId)
    );
  };

  if (isPending || loading) {
    return (
      <div className="flex min-h-[100vh] items-center justify-center bg-[#0B0B12] text-[#A1A1AA]">
        Loading products...
      </div>
    );
  }

  return (
    <div className="min-h-screen space-y-6 bg-[#0B0B12] p-4 text-white sm:p-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">
          Product Management
        </h1>
        <p className="mt-1 text-sm text-[#A1A1AA]">
          Manage and review all marketplace products.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-4">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#71717A]"
          />

          <input
            type="text"
            placeholder="Search products by name..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full rounded-lg border border-white/[0.08] bg-[#0B0B12] py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#8B5CF6]"
          />
        </div>

        {/* Status Filters */}
        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => {
                setActiveFilter(filter);
                setPage(1);
              }}
              className={`shrink-0 rounded-lg px-4 py-2 text-sm font-medium capitalize transition ${
                activeFilter === filter
                  ? "bg-[#8B5CF6] text-white"
                  : "bg-[#2D1B69]/40 text-[#A1A1AA] hover:bg-[#2D1B69]/70 hover:text-white"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex items-center justify-between gap-3 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
          <p>{error}</p>
          <button
            onClick={() => setError("")}
            className="shrink-0 text-red-300 hover:text-white"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Product Table */}
      <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#151522]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left text-sm">
            <thead className="border-b border-white/[0.08] bg-white/[0.02] text-[#A1A1AA]">
              <tr>
                <th className="px-5 py-4 font-medium">Product</th>
                <th className="px-5 py-4 font-medium">Seller</th>
                <th className="px-5 py-4 font-medium">Category</th>
                <th className="px-5 py-4 font-medium">Price</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 font-medium">Submission Date</th>
                <th className="px-5 py-4 font-medium">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/[0.06]">
              {products.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-12 text-center text-[#A1A1AA]"
                  >
                    No products found.
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr
                    key={product._id}
                    className="transition hover:bg-white/[0.02]"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.thumbnail}
                          alt={product.name}
                          className="h-10 w-10 rounded-lg object-cover"
                        />
                        <span className="font-medium text-white">
                          {product.name}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-[#A1A1AA]">
                      {product.sellerId}
                    </td>

                    <td className="px-5 py-4 text-[#A1A1AA]">
                      {product.category}
                    </td>

                    <td className="px-5 py-4 text-white">
                      ${product.discountPrice ?? product.regularPrice}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${statusStyles[product.status]}`}
                      >
                        {product.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-[#A1A1AA]">
                      {new Date(product.createdAt).toLocaleDateString()}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        {product.status === "pending" && (
                          <button
                            onClick={() => handleApprove(product)}
                            disabled={approvingId !== null}
                            className="text-green-400 transition hover:text-green-300 disabled:opacity-50"
                          >
                            {approvingId === product._id
                              ? "Approving..."
                              : "Approve"}
                          </button>
                        )}

                        {adminId && (
                          <ProductActions
                            product={product}
                            adminId={adminId}
                            onUpdated={handleProductUpdated}
                            onDeleted={handleProductDeleted}
                          />
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-white/[0.06] px-5 py-3 text-xs text-[#71717A]">
          Showing {products.length} of {pagination.totalProducts} products
        </div>
      </div>

      <Pagination
        currentPage={pagination.currentPage}
        totalPages={pagination.totalPages}
        onPageChange={setPage}
        loading={loading}
      />
    </div>
  );
}

