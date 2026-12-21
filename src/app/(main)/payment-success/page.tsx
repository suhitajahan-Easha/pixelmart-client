

import { requireRole } from "@/lib/role";
import PaymentSuccessContent from "./PaymentSuccessContent";

export default async function PaymentSuccessPage() {
  await requireRole("buyer");

  return <PaymentSuccessContent />;
}
