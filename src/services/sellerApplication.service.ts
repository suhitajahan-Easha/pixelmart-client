
import { apiFetch } from "@/lib/api";

export type SellerApplicationStatus = "pending" | "approved" | "rejected";

export interface SellerApplication {
  _id: string;
  userId: string;
  storeName: string;
  storeDescription: string;
  status: SellerApplicationStatus;
  rejectionReason?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AdminSellerApplication extends SellerApplication {
  applicant?: {
    name?: string;
    email?: string;
  };
}

// Buyer: Submit application
export const submitSellerApplication = async (
  userId: string,
  data: {
    storeName: string;
    storeDescription: string;
  }
) => {
  return apiFetch<SellerApplication>("/seller-applications", {
    method: "POST",
    body: JSON.stringify({ userId, ...data }),
  });
};

// Buyer: Get own application status
export const getMySellerApplication = async (userId: string) => {
  return apiFetch<SellerApplication | null>(
    `/seller-applications/${encodeURIComponent(userId)}`
  );
};

// Admin: Get all applications
export const getAllSellerApplications = async (adminId: string) => {
  return apiFetch<AdminSellerApplication[]>(
    `/seller-applications?adminId=${encodeURIComponent(adminId)}`
  );
};

// Admin: Approve application
export const approveSellerApplication = async (
  applicationId: string,
  adminId: string
) => {
  return apiFetch<null>(
    `/seller-applications/${encodeURIComponent(applicationId)}/approve`,
    {
      method: "PATCH",
      body: JSON.stringify({ adminId }),
    }
  );
};

// Admin: Reject application
export const rejectSellerApplication = async (
  applicationId: string,
  adminId: string,
  rejectionReason: string
) => {
  return apiFetch<null>(
    `/seller-applications/${encodeURIComponent(applicationId)}/reject`,
    {
      method: "PATCH",
      body: JSON.stringify({ adminId, rejectionReason }),
    }
  );
};
