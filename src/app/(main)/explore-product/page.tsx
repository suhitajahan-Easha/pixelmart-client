// "use client";

// import { useEffect, useState } from "react";
// import { motion } from "framer-motion";

// import {
//   getPublicProducts,
//   type PublicProduct,
//   type ProductPagination,
// } from "@/services/product.service";
// import ProductCard from "./ProductCard";
// import Pagination from "@/components/shared/Pagination";

// export default function ExploreProductsPage() {
//   const [products, setProducts] = useState<PublicProduct[]>([]);
//   const [pagination, setPagination] = useState<ProductPagination>({
//     currentPage: 1,
//     totalPages: 0,
//     totalProducts: 0,
//     limit: 8,
//   });

//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("");
//   const [minPrice, setMinPrice] = useState("");
//   const [maxPrice, setMaxPrice] = useState("");
//   const [fileType, setFileType] = useState("");
//   const [sort, setSort] = useState("newest");
//   const [page, setPage] = useState(1);

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         setLoading(true);
//         setError("");

//         const response = await getPublicProducts({
//           search,
//           category,
//           minPrice: minPrice ? Number(minPrice) : undefined,
//           maxPrice: maxPrice ? Number(maxPrice) : undefined,
//           fileType,
//           sort,
//           page,
//           limit: 8,
//         });

//         setProducts(response.products);
//         setPagination(response.pagination);
//       } catch (error) {
//         setError(
//           error instanceof Error ? error.message : "Failed to load products",
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, [search, category, minPrice, maxPrice, fileType, sort, page]);

//   const clearFilters = () => {
//     setSearch("");
//     setCategory("");
//     setMinPrice("");
//     setMaxPrice("");
//     setFileType("");
//     setSort("newest");
//     setPage(1);
//   };

//   return (
//     <main className="min-h-screen bg-[#0B0B12] px-4 py-10 text-white sm:px-6 lg:px-8">
//       <div className="mx-auto max-w-7xl px-5 space-y-8">
//         {/* Page Heading */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.3 }}
//           transition={{ duration: 0.4, ease: "easeOut" }}
//           className="space-y-2"
//         >
//           <h1 className="text-3xl font-bold sm:text-4xl">
//             Explore Digital Products
//           </h1>
//           <p className="text-sm text-gray-400 sm:text-base">
//             Discover quality digital products for your next project.
//           </p>
//         </motion.div>

//         {/* Search */}
//         <motion.input
//           type="text"
//           value={search}
//           onChange={(e) => {
//             setSearch(e.target.value);
//             setPage(1);
//           }}
//           placeholder="Search products by name, description, or tags..."
//           className="w-full rounded-xl border border-white/10 bg-[#151522] px-4 py-3 text-sm outline-none focus:border-purple-500"
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.3 }}
//           transition={{ duration: 0.4, ease: "easeOut", delay: 0.05 }}
//         />

//         {/* Filters */}
//         <motion.div
//           className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5"
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.2 }}
//           transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
//         >
//           <input
//             type="text"
//             value={category}
//             onChange={(e) => {
//               setCategory(e.target.value);
//               setPage(1);
//             }}
//             placeholder="Category"
//             className="rounded-lg border border-white/10 bg-[#151522] px-3 py-3 text-sm outline-none focus:border-purple-500"
//           />

//           <input
//             type="text"
//             value={fileType}
//             onChange={(e) => {
//               setFileType(e.target.value);
//               setPage(1);
//             }}
//             placeholder="File type (e.g. PDF)"
//             className="rounded-lg border border-white/10 bg-[#151522] px-3 py-3 text-sm outline-none focus:border-purple-500"
//           />

//           <input
//             type="number"
//             min="0"
//             value={minPrice}
//             onChange={(e) => {
//               setMinPrice(e.target.value);
//               setPage(1);
//             }}
//             placeholder="Minimum price"
//             className="rounded-lg border border-white/10 bg-[#151522] px-3 py-3 text-sm outline-none focus:border-purple-500"
//           />

//           <input
//             type="number"
//             min="0"
//             value={maxPrice}
//             onChange={(e) => {
//               setMaxPrice(e.target.value);
//               setPage(1);
//             }}
//             placeholder="Maximum price"
//             className="rounded-lg border border-white/10 bg-[#151522] px-3 py-3 text-sm outline-none focus:border-purple-500"
//           />

//           <button
//             onClick={clearFilters}
//             className="rounded-lg border border-white/10 px-4 py-3 text-sm text-gray-300 transition hover:bg-[#151522]"
//           >
//             Clear Filters
//           </button>
//         </motion.div>

//         {/* Products Heading and Sorting */}
//         <motion.div
//           className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center"
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.2 }}
//           transition={{ duration: 0.4, ease: "easeOut", delay: 0.15 }}
//         >
//           <div>
//             <h2 className="text-xl font-semibold">All Products</h2>
//             <p className="text-sm text-gray-400">
//               {pagination.totalProducts} products found
//             </p>
//           </div>

//           <select
//             value={sort}
//             onChange={(e) => {
//               setSort(e.target.value);
//               setPage(1);
//             }}
//             className="rounded-lg border border-white/10 bg-[#151522] px-4 py-3 text-sm outline-none focus:border-purple-500"
//           >
//             <option value="newest">Recently Added</option>
//             <option value="price_asc">Price: Low to High</option>
//             <option value="price_desc">Price: High to Low</option>
//             <option value="popular">Best Selling / Most Popular</option>
//           </select>
//         </motion.div>

//         {/* Product Grid */}
//         {loading ? (
//           <div className="py-20 text-center text-gray-400">
//             Loading products...
//           </div>
//         ) : error ? (
//           <div className="py-20 text-center text-red-400">{error}</div>
//         ) : products.length === 0 ? (
//           <div className="rounded-xl border border-white/10 bg-[#151522] py-20 text-center">
//             <h3 className="text-lg font-semibold">No products found</h3>
//             <p className="mt-2 text-sm text-gray-400">
//               Try changing your search or filters.
//             </p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
//             {products.map((product) => (
//               <ProductCard key={product._id} product={product} />
//             ))}
//           </div>
//         )}

//         {/* Pagination */}
//         {/* {!loading && !error && pagination.totalPages > 1 && (
//           <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
//             <p className="text-sm text-gray-400">
//               Page {pagination.currentPage} of {pagination.totalPages}
//             </p>

//             <div className="flex items-center gap-2">
//               <button
//                 disabled={page === 1}
//                 onClick={() => setPage((prev) => prev - 1)}
//                 className="rounded-lg border border-white/10 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
//               >
//                 Previous
//               </button>

//               <span className="rounded-lg bg-purple-600 px-4 py-2 text-sm">
//                 {pagination.currentPage}
//               </span>

//               <button
//                 disabled={page >= pagination.totalPages}
//                 onClick={() => setPage((prev) => prev + 1)}
//                 className="rounded-lg border border-white/10 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
//               >
//                 Next
//               </button>
//             </div>
//           </div>
//         )} */}
//         <Pagination
//           currentPage={pagination.currentPage}
//           totalPages={pagination.totalPages}
//           onPageChange={setPage}
//           loading={loading}
//         />
//       </div>
//     </main>
//   );
// }



"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";

import {
  getPublicProducts,
  type PublicProduct,
  type ProductPagination,
} from "@/services/product.service";
import ProductCard from "./ProductCard";
import Pagination from "@/components/shared/Pagination";
import { categories } from "@/components/Home/categories";

const FILE_TYPES = [
  "ZIP",
  "RAR",
  "PDF",
  "PSD",
  "FIG",
  "AI",
  "SKETCH",
  "HTML",
  "CSS",
  "JS",
  "TS",
];

const RATING_OPTIONS = [
  { label: "4★ & up", value: "4" },
  { label: "3★ & up", value: "3" },
  { label: "2★ & up", value: "2" },
  { label: "1★ & up", value: "1" },
];

function ExploreProductsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Read filters from URL
  const urlSearch = searchParams.get("search") || "";
  const urlCategory = searchParams.get("category") || "";
  const urlFileType = searchParams.get("fileType") || "";
  const urlMinPrice = searchParams.get("minPrice") || "";
  const urlMaxPrice = searchParams.get("maxPrice") || "";
  const urlMinRating = searchParams.get("minRating") || "";
  const urlSort = searchParams.get("sort") || "newest";
  const urlPage = Math.max(1, Number(searchParams.get("page") || 1) || 1);

  const [products, setProducts] = useState<PublicProduct[]>([]);
  const [pagination, setPagination] = useState<ProductPagination>({
    currentPage: 1,
    totalPages: 0,
    totalProducts: 0,
    limit: 8,
  });

  const [search, setSearch] = useState(urlSearch);
  const [category, setCategory] = useState(urlCategory);
  const [minPrice, setMinPrice] = useState(urlMinPrice);
  const [maxPrice, setMaxPrice] = useState(urlMaxPrice);
  const [minRating, setMinRating] = useState(urlMinRating);
  const [fileType, setFileType] = useState(urlFileType);
  const [sort, setSort] = useState(urlSort);
  const [page, setPage] = useState(urlPage);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Sync state when URL changes externally (e.g. Hero search or category link)
  useEffect(() => {
    setSearch(urlSearch);
    setCategory(urlCategory);
    setFileType(urlFileType);
    setMinPrice(urlMinPrice);
    setMaxPrice(urlMaxPrice);
    setMinRating(urlMinRating);
    setSort(urlSort);
    setPage(urlPage);
  }, [
    urlSearch,
    urlCategory,
    urlFileType,
    urlMinPrice,
    urlMaxPrice,
    urlMinRating,
    urlSort,
    urlPage,
  ]);

  // Keep URL query parameters in sync with active filters
  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (category) params.set("category", category);
    if (fileType) params.set("fileType", fileType);
    if (minPrice) params.set("minPrice", minPrice);
    if (maxPrice) params.set("maxPrice", maxPrice);
    if (minRating) params.set("minRating", minRating);
    if (sort && sort !== "newest") params.set("sort", sort);
    if (page > 1) params.set("page", String(page));

    const nextQuery = params.toString();
    const currentQuery = searchParams.toString();
    if (nextQuery !== currentQuery) {
      router.replace(
        nextQuery ? `/explore-product?${nextQuery}` : "/explore-product",
        { scroll: false }
      );
    }
  }, [
    search,
    category,
    fileType,
    minPrice,
    maxPrice,
    minRating,
    sort,
    page,
    router,
    searchParams,
  ]);

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getPublicProducts({
          search,
          category,
          minPrice: minPrice ? Number(minPrice) : undefined,
          maxPrice: maxPrice ? Number(maxPrice) : undefined,
          minRating: minRating ? Number(minRating) : undefined,
          fileType,
          sort,
          page,
          limit: 8,
        });

        setProducts(response.products);
        setPagination(response.pagination);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Failed to load products"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [search, category, minPrice, maxPrice, minRating, fileType, sort, page]);

  const clearFilters = () => {
    setSearch("");
    setCategory("");
    setMinPrice("");
    setMaxPrice("");
    setMinRating("");
    setFileType("");
    setSort("newest");
    setPage(1);

    router.replace("/explore-product", { scroll: false });
  };

  return (
    <main className="min-h-screen bg-[#0B0B12] px-4 py-10 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8 px-5">

        {/* Page Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="space-y-2"
        >
          <h1 className="text-3xl font-bold sm:text-4xl">
            Explore Digital Products
          </h1>

          <p className="text-sm text-gray-400 sm:text-base">
            Discover quality digital products for your next project.
          </p>
        </motion.div>

        {/* Search */}
        <motion.input
          type="text"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Search products by name, description, or tags..."
          className="w-full rounded-xl border border-white/10 bg-[#151522] px-4 py-3 text-sm outline-none focus:border-purple-500"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.05 }}
        />

        {/* Filters */}
        <motion.div
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
        >
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by category"
            className="rounded-lg border border-white/10 bg-[#151522] px-3 py-3 text-sm text-white outline-none focus:border-purple-500"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={fileType}
            onChange={(e) => {
              setFileType(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by file type"
            className="rounded-lg border border-white/10 bg-[#151522] px-3 py-3 text-sm text-white outline-none focus:border-purple-500"
          >
            <option value="">All File Types</option>
            {FILE_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          <select
            value={minRating}
            onChange={(e) => {
              setMinRating(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by rating"
            className="rounded-lg border border-white/10 bg-[#151522] px-3 py-3 text-sm text-white outline-none focus:border-purple-500"
          >
            <option value="">Any Rating</option>
            {RATING_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <input
            type="number"
            min="0"
            value={minPrice}
            onChange={(e) => {
              setMinPrice(e.target.value);
              setPage(1);
            }}
            placeholder="Min price"
            className="rounded-lg border border-white/10 bg-[#151522] px-3 py-3 text-sm outline-none focus:border-purple-500"
          />

          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(e) => {
              setMaxPrice(e.target.value);
              setPage(1);
            }}
            placeholder="Max price"
            className="rounded-lg border border-white/10 bg-[#151522] px-3 py-3 text-sm outline-none focus:border-purple-500"
          />

          <button
            onClick={clearFilters}
            className="rounded-lg border border-white/10 px-4 py-3 text-sm text-gray-300 transition hover:bg-[#151522]"
          >
            Clear Filters
          </button>
        </motion.div>

        {/* Products Heading and Sorting */}
        <motion.div
          className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.15 }}
        >
          <div>
            <h2 className="text-xl font-semibold">
              {category || (search ? "Search Results" : "All Products")}
            </h2>

            <p className="text-sm text-gray-400">
              {pagination.totalProducts} products found
            </p>
          </div>

          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
            className="rounded-lg border border-white/10 bg-[#151522] px-4 py-3 text-sm outline-none focus:border-purple-500"
          >
            <option value="newest">Recently Added</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="popular">Best Selling / Most Popular</option>
          </select>
        </motion.div>

        {/* Product Grid */}
        {loading ? (
          <div className="py-20 text-center text-gray-400">
            Loading products...
          </div>
        ) : error ? (
          <div className="py-20 text-center text-red-400">
            {error}
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-xl border border-white/10 bg-[#151522] py-20 text-center">
            <h3 className="text-lg font-semibold">
              No products found
            </h3>

            <p className="mt-2 text-sm text-gray-400">
              Try changing your search or filters.
            </p>

            <button
              onClick={clearFilters}
              className="mt-5 rounded-lg bg-[#8B5CF6] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#7C3AED]"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}

        {/* Pagination */}
        <Pagination
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          onPageChange={setPage}
          loading={loading}
        />
      </div>
    </main>
  );
}

export default function ExploreProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#0B0B12] text-gray-400">
          Loading products...
        </div>
      }
    >
      <ExploreProductsContent />
    </Suspense>
  );
}

