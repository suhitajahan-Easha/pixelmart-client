
import { requireRole } from "@/lib/role";
import CheckoutContent from "./CheckoutContent";

export default async function CheckoutPage() {
  await requireRole("buyer");

  return <CheckoutContent />;
}