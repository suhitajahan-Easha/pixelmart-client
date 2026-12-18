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