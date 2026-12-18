"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { verifyCheckoutSession } from "@/services/payment.service";

export default function PaymentSuccessPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const verifyPayment = async () => {
      if (!sessionId) {
        setError("Payment session ID is missing.");
        setLoading(false);
        return;
      }

      try {
        await verifyCheckoutSession(sessionId);
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Payment verification failed."
        );
      } finally {
        setLoading(false);
      }
    };

    verifyPayment();
  }, [sessionId]);

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-7xl items-center justify-center px-5 py-12">
      <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#151522] p-8 text-center">
        {loading ? (
          <>
            <h1 className="text-2xl font-bold text-white">Verifying Payment...</h1>
            <p className="mt-3 text-[#A1A1AA]">Please wait while we confirm your payment.</p>
          </>
        ) : error ? (
          <>
            <h1 className="text-2xl font-bold text-red-400">Payment Verification Failed</h1>
            <p className="mt-3 text-[#A1A1AA]">{error}</p>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-green-400">Payment Successful!</h1>
            <p className="mt-3 text-[#A1A1AA]">
              Your payment has been verified successfully. Thank you for purchasing from PixelMart!
            </p>
          </>
        )}

        {!loading && (
          <Link
            href="/explore-product"
            className="mt-7 inline-block rounded-lg bg-[#8B5CF6] px-6 py-3 font-medium text-white transition hover:bg-[#7C3AED]"
          >
            Continue Shopping
          </Link>
        )}
      </div>
    </div>
  );
}