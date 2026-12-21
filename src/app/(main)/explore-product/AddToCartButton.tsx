
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";

import { toast } from "react-toastify";
import { addToCart, getCart } from "@/lib/cart";

interface AddToCartButtonProps {
  productId: string;
}

export default function AddToCartButton({
  productId,
}: AddToCartButtonProps) {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    setIsAdded(
      getCart(session?.user?.id).some((item) => item.productId === productId)
    );
  }, [productId, session?.user?.id]);

  const handleAddToCart = () => {
    if (isPending) return;

    if (!session?.user) {
      router.push(
        `/login?callbackURL=${encodeURIComponent(
          `/explore-product/${productId}`
        )}`
      );
      return;
    }

    if (session.user.role !== "buyer") {
      toast.error("Only buyers can add products to cart.");
      return;
    }

    if (getCart(session.user.id).some((item) => item.productId === productId)) {
      setIsAdded(true);
      router.push("/cart");
      return;
    }

    addToCart(productId, session.user.id);
    window.dispatchEvent(new Event("pixelmart-cart-updated"));
    setIsAdded(true);
    toast.success("Product added to cart!");
  };

  const handleProceedToCheckout = () => {
    router.push("/cart");
  };

  return (
    <button
      onClick={isAdded ? handleProceedToCheckout : handleAddToCart}
      disabled={isPending}
      className="rounded-lg border border-purple-500 px-6 py-3 font-semibold text-purple-400 transition hover:bg-purple-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
    >
      {isPending
        ? "Please wait..."
        : isAdded
          ? "Go to Cart"
          : "Add to Cart"}
    </button>
  );
}
