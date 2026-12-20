import { apiFetch } from "@/lib/api";

export interface Product {
  _id: string;
  name: string;
  category: string;
  thumbnail: string;
  regularPrice: number;
  discountPrice?: number | null;
  status: "pending" | "approved" | "rejected" | "archived";
  sellerId: string;
  createdAt: string;
  sales?: number;
  rating?: number;
  rejectionReason?: string;
  updatedAt?: string;

  // Additional product details
  shortDescription: string;
  description: string;
  previewImages: string[];
  tags: string[];
}
export interface PublicProduct extends Product {
  fileType: string;
  fileSize: number;
  totalSales?: number;
  seller?: { name: string };
}

export interface SellerProductsResponse {
  products: Product[];
  summary: {
    total: number;
    pending: number;
    approved: number;
    rejected: number;
  };
  pagination: ProductPagination;
}

export const getSellerProducts = async (
  //before jwt
  // sellerId: string,
  //after jwt
  page = 1,
  limit = 8
) => {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  //before jwt
  // const response = await apiFetch<SellerProductsResponse>(
  //   `/seller/products/${sellerId}?${params.toString()}`
  // );

  //after jwt
  const response = await apiFetch<SellerProductsResponse>(
    `/seller/products/my?${params.toString()}`
  );

  return response.data;
};


export const updateSellerProduct = async (
  productId: string,
 
  updateData: Partial<Product>
) => {
  const response = await apiFetch<null>(
    `/seller/products/${productId}`,
    {
      method: "PATCH",
      body: JSON.stringify(
        updateData
      ),
    }
  );

  return response;
};
//before jwt
// export const deleteSellerProduct = async (
//   productId: string,
//   sellerId: string
// ) => {
//   const response = await apiFetch<null>(
//     `/seller/products/${productId}`,
//     {
//       method: "DELETE",
//       body: JSON.stringify({ sellerId }),
//     }
//   );

//   return response;
// };

//after jwt 
export const deleteSellerProduct = async (productId: string) => {
  const response = await apiFetch<null>(
    `/seller/products/${productId}`,
    {
      method: "DELETE",
    }
  );

  return response;
};

// Admin APIs

export interface AdminProductFilters {
  search?: string;
  status?: string;
  page?: number;
  limit?: number;
}

export interface AdminProductsResponse {
  products: Product[];
  pagination: ProductPagination;
}

// Get all products
export const getAllProducts = async (
  userId: string,
  filters: AdminProductFilters = {}
) => {
  const params = new URLSearchParams({ userId });

  if (filters.search) params.set("search", filters.search);
  if (filters.status && filters.status !== "all") {
    params.set("status", filters.status);
  }
  if (filters.page) params.set("page", String(filters.page));
  if (filters.limit) params.set("limit", String(filters.limit));

  const response = await apiFetch<AdminProductsResponse>(
    `/admin/products?${params.toString()}`
  );

  return response.data;
};

// Approve or reject product
export const updateProductStatus = async (
  productId: string,
  userId: string,
  status: "approved" | "rejected",
  rejectionReason?: string
) => {
  const response = await apiFetch<null>(
    `/admin/products/${productId}/status`,
    {
      method: "PATCH",
      body: JSON.stringify({
        userId,
        status,
        rejectionReason,
      }),
    }
  );

  return response;
};

// Archive product
export const archiveProduct = async (
  productId: string,
  userId: string
) => {
  const response = await apiFetch<null>(
    `/admin/products/${productId}/archive`,
    {
      method: "PATCH",
      body: JSON.stringify({ userId }),
    }
  );

  return response;
};

// Permanently delete product
export const deleteAdminProduct = async (
  productId: string,
  userId: string
) => {
  const response = await apiFetch<null>(
    `/admin/products/${productId}`,
    {
      method: "DELETE",
      body: JSON.stringify({ userId }),
    }
  );

  return response;
};


export interface PublicProductFilters {
  search?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  fileType?: string;
  sort?: string;
  page?: number;
  limit?: number;
}

export interface PublicProduct extends Product {
  fileType: string;
  fileSize: number;
  averageRating?: number;
  totalReviews?: number;
  seller?: {
    name: string;
  };
}

export interface ProductPagination {
  currentPage: number;
  totalPages: number;
  totalProducts: number;
  limit: number;
}

export interface PublicProductResponse {
  products: PublicProduct[];
  pagination: ProductPagination;
}

export const getPublicProducts = async (
  filters: PublicProductFilters
) => {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      params.set(key, String(value));
    }
  });

  const response = await apiFetch<PublicProductResponse>(
    `/products?${params.toString()}`
  );

  return response.data;
};

export const getPublicProductById = async (
  productId: string
) => {
  const response = await apiFetch<PublicProduct>(
    `/products/${productId}`
  );

  return response.data;
};

export const downloadProduct = async (
  productId: string,
  buyerId: string
) => {
  const response = await apiFetch<{ downloadUrl: string }>(
    `/products/${productId}/download`,
    {
      method: "POST",
      body: JSON.stringify({ buyerId }),
    }
  );

  return response.data;
};

// Featured Creators
export interface FeaturedCreator {
  _id: string;
  name: string;
  image?: string;
  totalProducts: number;
}

export const getFeaturedCreators = async () => {
  const response = await apiFetch<FeaturedCreator[]>(
    "/products/featured-creators"
  );

  return response.data;
};