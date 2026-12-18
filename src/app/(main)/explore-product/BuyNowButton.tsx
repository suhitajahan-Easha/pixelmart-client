"use client";

import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { toast } from "react-toastify";

interface BuyNowButtonProps {
  productId: string;
}

export default function BuyNowButton({ productId }: BuyNowButtonProps) {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const handleBuyNow = () => {
    if (isPending) return;

    if (!session?.user) {
      router.push(
        `/login?callbackURL=${encodeURIComponent(`/explore-product/${productId}`)}`
      );
      return;
    }

    if (session.user.role !== "buyer") {
      toast.error("Only buyers can purchase products.");
      return;
    }

    router.push(`/checkout?productId=${productId}`);
  };

  return (
    <button
      onClick={handleBuyNow}
      disabled={isPending}
      className="rounded-lg bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {isPending ? "Please wait..." : "Buy Now"}
    </button>
  );
}