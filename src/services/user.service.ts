
import { apiFetch } from "@/lib/api";
import type { PublicProduct } from "./product.service";

export type UserRole = "buyer" | "seller" | "admin";
export type UserStatus = "active" | "blocked";

export interface User {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  createdAt: string;
}
export interface PublicSeller {
  _id: string;
  name: string;
}

export interface PublicSellerProfile {
  seller: PublicSeller;
  totalProducts: number;
  products: PublicProduct[];
}
// Get public seller profile
export const getPublicSellerProfile = async (sellerId: string) => {
  const response = await apiFetch<PublicSellerProfile>(
    `/sellers/${sellerId}`
  );

  return response.data;
};

// Get all users
export const getAllUsers = async () => {
  return await apiFetch<User[]>("/admin/users");
};

// Get a single user
export const getUserById = async (id: string) => {
  return await apiFetch<User>(`/admin/users/${id}`);
};

// Change user role
export const changeUserRole = async (
  id: string,
  role: UserRole
) => {
  return await apiFetch<User>(`/admin/users/${id}/role`, {
    method: "PATCH",
    body: JSON.stringify({ role }),
  });
};

// Block user
export const blockUser = async (id: string) => {
  return await apiFetch<User>(`/admin/users/${id}/block`, {
    method: "PATCH",
  });
};

// Unblock user
export const unblockUser = async (id: string) => {
  return await apiFetch<User>(`/admin/users/${id}/unblock`, {
    method: "PATCH",
  });
};

