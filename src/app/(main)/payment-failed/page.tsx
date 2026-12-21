

import { requireRole } from "@/lib/role";
import PaymentFailedContent from "./PaymentFailedContent";


export default async function PaymentFailedPage() {
  await requireRole("buyer");

  return <PaymentFailedContent />;
}
