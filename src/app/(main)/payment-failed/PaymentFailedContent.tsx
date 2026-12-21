
"use client";

import Link from "next/link";

export default function PaymentFailedContent() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-7xl items-center justify-center px-5 py-12">
      <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#151522] p-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10 text-3xl text-red-400">
          ✕
        </div>

        <h1 className="mt-5 text-2xl font-bold text-red-400">
          Payment Failed
        </h1>

        <p className="mt-3 text-[#A1A1AA]">
          Unfortunately, your payment could not be completed.
          Your order may still be pending. Please try again.
        </p>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/explore-product"
            className="rounded-lg border border-white/10 px-6 py-3 font-medium text-white transition hover:bg-white/5"
          >
            Continue Shopping
          </Link>

          <Link
            href="/buyer/orders"
            className="rounded-lg bg-[#8B5CF6] px-6 py-3 font-medium text-white transition hover:bg-[#7C3AED]"
          >
            My Orders
          </Link>
        </div>
      </div>
    </div>
  );
}
