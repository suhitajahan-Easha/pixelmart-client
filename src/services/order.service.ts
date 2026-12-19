
import { apiFetch } from "@/lib/api";

export interface CreateOrderItem {
  productId: string;
  quantity: number;
}

export interface CreateOrderPayload {
  buyerId: string;
  items: CreateOrderItem[];
}

export interface CreatedOrder {
  _id: string;
  buyerId: string;
  totalAmount: number;
  paymentStatus: "pending" | "paid" | "failed";
  orderStatus: "pending" | "completed" | "cancelled";
}

export interface BuyerOrder {
  _id: string;
  buyerId: string;
  items: {
    productId: string;
    productName: string;
    thumbnail: string;
    quantity: number;
    finalPrice: number;
  }[];
  subtotal: number;
  discount: number;
  totalAmount: number;
  paymentStatus: "pending" | "paid" | "failed";
  orderStatus: "pending" | "completed" | "cancelled";
  createdAt: string;
  updatedAt: string;
  payment?: {
    transactionId?: string;
    paymentGateway?: string;
    paymentStatus?: "pending" | "paid" | "failed";
    validationDate?: string;
  };
}

// Admin Order
export interface AdminOrder extends BuyerOrder {
  buyer?: {
    name: string;
    email: string;
  };
}

// Seller Sales
export interface SellerSale {
  _id: string;
  createdAt: string;
  orderStatus: "pending" | "completed" | "cancelled";
  product: {
    productId: string;
    productName: string;
    thumbnail: string;
    quantity: number;
    finalPrice: number;
  };
  grossSale: number;
  commission: number;
  netEarnings: number;
}

// Seller Earnings
export interface SellerEarnings {
  summary: {
    totalGrossSales: number;
    totalCommission: number;
    totalNetEarnings: number;
    totalSales: number;
  };
  history: SellerSale[];
}

// Existing functions - unchanged
export const createOrder = async (payload: CreateOrderPayload) => {
  const response = await apiFetch<CreatedOrder>("/orders", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  return response.data;
};

export const checkProductPurchase = async (
  productId: string,
  buyerId: string
) => {
  const response = await apiFetch<{ purchased: boolean }>(
    `/orders/check-purchase/${productId}`,
    {
      method: "POST",
      body: JSON.stringify({ buyerId }),
    }
  );

  return response.data.purchased;
};

export const getBuyerOrders = async (buyerId: string) => {
  const response = await apiFetch<BuyerOrder[]>(
    `/orders/buyer/${buyerId}`
  );

  return response.data;
};

// New function: Admin - Get All Orders
export const getAllOrders = async (
  search?: string,
  status?: string
) => {
  const params = new URLSearchParams();

  if (search) params.set("search", search);
  if (status) params.set("status", status);

  const query = params.toString();

  const response = await apiFetch<AdminOrder[]>(
    `/orders/admin/all${query ? `?${query}` : ""}`
  );

  return response.data;
};

// New function: Seller - Get Sales
export const getSellerSales = async (sellerId: string) => {
  const response = await apiFetch<SellerSale[]>(
    `/orders/seller/${sellerId}/sales`
  );

  return response.data;
};

// Seller Overview
export interface SellerOverview {
  stats: {
    totalProducts: number;
    approvedProducts: number;
    pendingProducts: number;
    rejectedProducts: number;
    totalSales: number;
    estimatedEarnings: number;
    averageRating: number;
  };
  monthlyStats: {
    label: string;
    sales: number;
    earnings: number;
  }[];
  bestSellingProducts: {
    _id: string;
    name: string;
    category: string;
    sales: number;
    revenue: number;
  }[];
}

// New function: Seller - Get Earnings
export const getSellerEarnings = async (sellerId: string) => {
  const response = await apiFetch<SellerEarnings>(
    `/orders/seller/${sellerId}/earnings`
  );

  return response.data;
};

// Buyer Overview
export interface BuyerOverview {
  stats: {
    totalPurchases: number;
    totalSpent: number;
    downloadableProducts: number;
    totalReviews: number;
  };
  recentPurchases: {
    _id: string;
    totalAmount: number;
    orderStatus: string;
    createdAt: string;
    items: {
      productId: string;
      productName: string;
      thumbnail: string;
      finalPrice: number;
    }[];
  }[];
  recentDownloads: {
    _id: string;
    productName: string;
    thumbnail: string;
    lastPurchasedAt: string;
  }[];
  recentReviews: {
    _id: string;
    productId: string;
    rating: number;
    comment: string;
    createdAt: string;
  }[];
}

// New function: Seller - Get Overview
export const getSellerOverview = async (sellerId: string) => {
  const response = await apiFetch<SellerOverview>(
    `/orders/seller/${sellerId}/overview`
  );

  return response.data;
};

// New function: Buyer - Get Overview
export const getBuyerOverview = async (buyerId: string) => {
  const response = await apiFetch<BuyerOverview>(
    `/orders/buyer/${buyerId}/overview`
  );

  return response.data;
};
