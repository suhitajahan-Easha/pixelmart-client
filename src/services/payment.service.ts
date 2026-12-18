import { apiFetch } from "@/lib/api";

interface CreateCheckoutSessionPayload {
  orderId: string;
  buyerId: string;
}

interface CheckoutSession {
  checkoutUrl: string;
  sessionId: string;
}


export interface AdminPayment {
  _id: string;
  orderId: string;
  buyerId: string;
  buyer?: {
    name: string;
    email: string;
  };
  paymentGateway: string;
  amount: number;
  paymentStatus: "pending" | "paid" | "failed";
  transactionId?: string;
  validationDate?: string;
  createdAt: string;
}
export const createCheckoutSession = async (
  payload: CreateCheckoutSessionPayload
) => {
  const response = await apiFetch<CheckoutSession>(
    "/payments/create-checkout-session",
    {
      method: "POST",
      body: JSON.stringify(payload),
    }
  );

  return response.data;
};

interface VerifyPaymentResponse {
  orderId: string;
  paymentStatus: "paid";
  transactionId?: string;
}

export const verifyCheckoutSession = async (sessionId: string) => {
  const response = await apiFetch<VerifyPaymentResponse>(
    "/payments/verify-checkout-session",
    {
      method: "POST",
      body: JSON.stringify({ sessionId }),
    }
  );

  return response.data;
};

//admin
export const getAllPayments = async (
  search?: string,
  status?: string
) => {
  const params = new URLSearchParams();

  if (search) params.set("search", search);
  if (status) params.set("status", status);

  const query = params.toString();

  const response = await apiFetch<AdminPayment[]>(
    `/payments/admin/all${query ? `?${query}` : ""}`
  );

  return response.data;
};