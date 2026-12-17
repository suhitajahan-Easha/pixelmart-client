import { apiFetch } from "@/lib/api";

export interface Product {
  _id: string;
  name: string;
  category: string;
  thumbnail: string;
  regularPrice: number;
  discountPrice?: number;
  status: "pending" | "approved" | "rejected" | "archived";
  sellerId: string;
  createdAt: string;
  sales?: number;
  rating?: number;
  rejectionReason?: string;

  // Additional product details
  shortDescription: string;
  description: string;
  previewImages: string[];
  tags: string[];
}

export const getSellerProducts = async (sellerId: string) => {
  const response = await apiFetch<Product[]>(
    `/seller/products/${sellerId}`
  );

  return response.data;
};


export const updateSellerProduct = async (
  productId: string,
  sellerId: string,
  updateData: Partial<Product>
) => {
  const response = await apiFetch<null>(
    `/seller/products/${productId}`,
    {
      method: "PATCH",
      body: JSON.stringify({
        sellerId,
        ...updateData,
      }),
    }
  );

  return response;
};

export const deleteSellerProduct = async (
  productId: string,
  sellerId: string
) => {
  const response = await apiFetch<null>(
    `/seller/products/${productId}`,
    {
      method: "DELETE",
      body: JSON.stringify({ sellerId }),
    }
  );

  return response;
};

// Admin APIs

// Get all products
export const getAllProducts = async (userId: string) => {
  const response = await apiFetch<Product[]>(
    `/admin/products?userId=${userId}`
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
