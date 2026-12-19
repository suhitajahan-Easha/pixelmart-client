import { apiFetch } from "@/lib/api";
import type { PublicProduct } from "@/services/product.service";

export interface AiChatResponse {
  reply: string;
  products: PublicProduct[];
}

export const askAiAssistant = async (
  message: string
): Promise<AiChatResponse> => {
  const response = await apiFetch<AiChatResponse>("/chat", {
    method: "POST",
    body: JSON.stringify({ message }),
  });

  return response.data;
};
