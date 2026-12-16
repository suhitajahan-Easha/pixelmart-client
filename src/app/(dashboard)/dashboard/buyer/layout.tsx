
import { requireRole } from "@/lib/role";
import React from "react";

const CustomerDashboardLayout = async ({ children }: { children: React.ReactNode }) => {
  await requireRole("buyer");
  return children;
};

export default CustomerDashboardLayout;