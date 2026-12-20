
// const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

// export interface ApiResponse<T> {
//   success: boolean;
//   message: string;
//   data: T;
// }

// export const apiFetch = async <T>(
//   endpoint: string,
//   options: RequestInit = {}
// ): Promise<ApiResponse<T>> => {
//   if (!API_BASE_URL) {
//     throw new Error("API URL is not configured");
//   }

//   const headers = new Headers(options.headers);

//   // Set JSON content type for JSON requests
//   if (
//     options.body &&
//     !(options.body instanceof FormData) &&
//     !headers.has("Content-Type")
//   ) {
//     headers.set("Content-Type", "application/json");
//   }

//   const response = await fetch(`${API_BASE_URL}${endpoint}`, {
//     ...options,
//     headers,
//   });

//   const result = await response.json().catch(() => null);

//   if (!response.ok || result?.success === false) {
//     throw new Error(
//       result?.message || `Request failed: ${response.status}`
//     );
//   }

//   return result as ApiResponse<T>;
// };




///after added jwt 

import { authClient } from "@/lib/auth-client";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export const apiFetch = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> => {
  if (!API_BASE_URL) {
    throw new Error("API URL is not configured");
  }

  const headers = new Headers(options.headers);

  // Get JWT token from Better Auth
  try {
    const { data } = await authClient.token();

    if (data?.token) {
      headers.set("Authorization", `Bearer ${data.token}`);
    }
  } catch {
    // Continue without token for public API requests
  }

  // Set JSON content type for JSON requests
  if (
    options.body &&
    !(options.body instanceof FormData) &&
    !headers.has("Content-Type")
  ) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const result = await response.json().catch(() => null);

  if (!response.ok || result?.success === false) {
    throw new Error(
      result?.message || `Request failed: ${response.status}`
    );
  }

  return result as ApiResponse<T>;
};
