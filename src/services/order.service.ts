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


export const createOrder = async (payload: CreateOrderPayload) => {
  const response = await apiFetch<CreatedOrder>("/orders", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  return response.data;
};