import { requireRole } from "@/lib/role";
import Link from "next/link";

export default async function PaymentCancelledPage() {
   await requireRole("buyer");
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-7xl items-center justify-center px-5 py-12">
      <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#151522] p-8 text-center">
        <h1 className="text-2xl font-bold text-red-400">
          Payment Cancelled
        </h1>

        <p className="mt-3 text-[#A1A1AA]">
          Your payment was not completed. Your order is still pending.
          You can return and try again.
        </p>

        <Link
          href="/explore-product"
          className="mt-7 inline-block rounded-lg bg-[#8B5CF6] px-6 py-3 font-medium text-white transition hover:bg-[#7C3AED]"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}