import { apiFetch } from "@/lib/api";

interface CreateCheckoutSessionPayload {
  orderId: string;
  buyerId: string;
}

interface CheckoutSession {
  checkoutUrl: string;
  sessionId: string;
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