
import { apiFetch } from "@/lib/api";

export interface BuyerReview {
  _id: string;
  productId: string;
  buyerId: string;
  rating: number;
  comment: string;
  status: "visible" | "removed";
  createdAt: string;
  updatedAt: string;
  product?: {
    name: string;
    thumbnail: string;
  };
  buyer?: {
  name: string;
};



moderationReason?: string;
}

export interface CreateReviewData {
  buyerId: string;
  productId: string;
  rating: number;
  comment: string;
}

export interface UpdateReviewData {
  buyerId: string;
  rating: number;
  comment: string;
}

export const getBuyerReviews = async (buyerId: string) => {
  const response = await apiFetch<BuyerReview[]>(
    `/reviews/buyer/${buyerId}`
  );

  return response.data;
};

export const createReview = async (data: CreateReviewData) => {
  const response = await apiFetch<BuyerReview>("/reviews", {
    method: "POST",
    body: JSON.stringify(data),
  });

  return response.data;
};

export const updateReview = async (
  reviewId: string,
  data: UpdateReviewData
) => {
  const response = await apiFetch<BuyerReview>(`/reviews/${reviewId}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });

  return response.data;
};

export const deleteReview = async (
  reviewId: string,
  buyerId: string
) => {
  const response = await apiFetch<null>(`/reviews/${reviewId}`, {
    method: "DELETE",
    body: JSON.stringify({ buyerId }),
  });

  return response;
};


export interface SellerReviewFilters {
  productId?: string;
  rating?: number;
}

export const getSellerReviews = async (
  sellerId: string,
  filters?: SellerReviewFilters
) => {
  const params = new URLSearchParams();

  if (filters?.productId) params.set("productId", filters.productId);
  if (filters?.rating) params.set("rating", String(filters.rating));

  const query = params.toString();

  const response = await apiFetch<BuyerReview[]>(
    `/reviews/seller/${sellerId}${query ? `?${query}` : ""}`
  );

  return response.data;
};

export const getAllReviews = async () => {
  const response = await apiFetch<BuyerReview[]>("/reviews/admin/all");
  return response.data;
};

export const removeReview = async (
  reviewId: string,
  adminId: string,
  reason: string
) => {
  return apiFetch<BuyerReview>(
    `/reviews/admin/${reviewId}/remove`,
    {
      method: "PATCH",
      body: JSON.stringify({ adminId, reason }),
    }
  );
};


// Get latest public reviews for homepage
export const getLatestPublicReviews = async () => {
  const response = await apiFetch<BuyerReview[]>(
    "/reviews/public/latest"
  );

  return response.data;
};

export interface RatingSummary {
  averageRating: number;
  totalReviews: number;
  ratingDistribution: Record<string, number>;
}

export const getOverallRatingSummary = async () => {
  const response = await apiFetch<RatingSummary>(
    "/reviews/public/summary"
  );

  return response.data;
};

export const getProductRatingSummary = async (productId: string) => {
  const response = await apiFetch<RatingSummary>(
    `/reviews/product/${productId}/summary`
  );

  return response.data;
};

export const getProductReviews = async (productId: string) => {
  const response = await apiFetch<BuyerReview[]>(
    `/reviews/product/${productId}`
  );

  return response.data;
};