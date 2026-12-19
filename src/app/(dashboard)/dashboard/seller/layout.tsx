
import { requireRole } from "@/lib/role";
import React from "react";

const SellerDashboardLayout = async ({ children }: { children: React.ReactNode }) => {
  await requireRole("seller");
  return children;
};

export default SellerDashboardLayout;
