"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Trash2, ShoppingCart } from "lucide-react";
import { toast } from "react-toastify";
import { useSession } from "@/lib/auth-client";
import {
  getCart,
  removeFromCart,
  updateCartQuantity,
} from "@/lib/cart";
import {
  getPublicProductById,
  PublicProduct,
} from "@/services/product.service";

const getSellingPrice = (product: PublicProduct) => {
  if (
    product.discountPrice != null &&
    product.discountPrice < product.regularPrice
  ) {
    return product.discountPrice;
  }

  return product.regularPrice;
};

export default function CartContent() {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const buyerId = session?.user?.id;

  const [products, setProducts] = useState<PublicProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [removingId, setRemovingId] = useState<string | null>(null);

  useEffect(() => {
    if (isPending) return;

    const loadCart = async () => {
      try {
        setLoading(true);
        setError("");

        const cart = getCart(buyerId);

        // Digital products are single-license items, so quantity is always 1.
        cart.forEach((item) => {
          if (item.quantity !== 1) {
            updateCartQuantity(item.productId, 1, buyerId);
          }
        });

        const productIds = Array.from(
          new Set(cart.map((item) => item.productId))
        );

        if (productIds.length === 0) {
          setProducts([]);
          return;
        }

        const results = await Promise.allSettled(
          productIds.map((id) => getPublicProductById(id))
        );

        const available: PublicProduct[] = [];
        let unavailableCount = 0;

        results.forEach((result, index) => {
          if (result.status === "fulfilled") {
            available.push(result.value);
          } else {
            unavailableCount += 1;
            removeFromCart(productIds[index], buyerId);
          }
        });

        if (unavailableCount > 0) {
          toast.info(
            `${unavailableCount} item${
              unavailableCount > 1 ? "s" : ""
            } no longer available and removed from your cart.`
          );
          window.dispatchEvent(new Event("pixelmart-cart-updated"));
        }

        setProducts(available);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load cart");
      } finally {
        setLoading(false);
      }
    };

    loadCart();
  }, [buyerId, isPending]);

  const handleRemove = (productId: string) => {
    setRemovingId(productId);
    removeFromCart(productId, buyerId);
    setProducts((prev) => prev.filter((product) => product._id !== productId));
    setRemovingId(null);
    toast.success("Product removed from cart.");
    window.dispatchEvent(new Event("pixelmart-cart-updated"));
  };

  const subtotal = products.reduce(
    (total, product) => total + product.regularPrice,
    0
  );
  const discount = products.reduce(
    (total, product) =>
      total + (product.regularPrice - getSellingPrice(product)),
    0
  );
  const totalAmount = subtotal - discount;

  if (loading) {
    return (
      <div className="flex min-h-[100vh] items-center justify-center bg-[#0B0B12] text-gray-400">
        Loading cart...
      </div>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-[#0B0B12] px-5 py-20 text-center">
        <p className="text-red-400">{error}</p>

        <Link
          href="/explore-product"
          className="mt-4 inline-block text-purple-400 hover:text-purple-300"
        >
          Back to Explore Products
        </Link>
      </main>
    );
  }

  if (products.length === 0) {
    return (
      <main className="flex min-h-[100vh] flex-col items-center justify-center gap-4 bg-[#0B0B12] px-4 text-center text-white">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#8B5CF6]/30 bg-[#2D1B69] text-[#C4B5FD]">
          <ShoppingCart size={28} />
        </div>

        <h1 className="text-2xl font-bold">Your cart is empty</h1>

        <p className="text-gray-400">
          Add some digital products to get started.
        </p>

        <Link
          href="/explore-product"
          className="mt-2 rounded-lg bg-[#8B5CF6] px-6 py-3 font-medium text-white transition hover:bg-[#7C3AED]"
        >
          Explore Products
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0B0B12] px-5 py-12 text-white">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/explore-product"
          className="text-sm text-gray-400 transition hover:text-purple-400"
        >
          ← Continue Shopping
        </Link>

        <h1 className="mt-6 text-3xl font-bold">My Cart</h1>

        <p className="mt-2 text-gray-400">
          {products.length} {products.length === 1 ? "item" : "items"} in your
          cart.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Cart Items */}
          <section className="space-y-4 lg:col-span-2">
            {products.map((product) => {
              const sellingPrice = getSellingPrice(product);
              const hasDiscount = sellingPrice < product.regularPrice;

              return (
                <div
                  key={product._id}
                  className="flex flex-col gap-4 rounded-xl border border-white/10 bg-[#151522] p-5 sm:flex-row sm:items-center"
                >
                  <img
                    src={product.thumbnail}
                    alt={product.name}
                    className="h-28 w-full rounded-lg object-cover sm:w-40"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-purple-400">
                      {product.category}
                    </p>

                    <Link
                      href={`/explore-product/${product._id}`}
                      className="mt-1 block text-lg font-semibold transition hover:text-purple-300"
                    >
                      {product.name}
                    </Link>

                    <p className="mt-1 text-sm text-gray-400">
                      {product.shortDescription}
                    </p>

                    <p className="mt-2 text-sm text-gray-500">
                      Sold by: {product.seller?.name || "Unknown Seller"}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <div className="text-right">
                      <p className="text-lg font-semibold text-purple-400">
                        ${sellingPrice.toFixed(2)}
                      </p>
                      {hasDiscount && (
                        <p className="text-xs text-gray-500 line-through">
                          ${product.regularPrice.toFixed(2)}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRemove(product._id)}
                      disabled={removingId === product._id}
                      aria-label={`Remove ${product.name} from cart`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/20 px-3 py-1.5 text-xs font-medium text-red-400 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Trash2 size={14} />
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </section>

          {/* Cart Summary */}
          <section className="h-fit rounded-xl border border-white/10 bg-[#151522] p-6">
            <h2 className="text-xl font-semibold">Cart Summary</h2>

            <div className="mt-6 space-y-4">
              <div className="flex justify-between text-sm text-gray-400">
                <span>Items ({products.length})</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-sm text-green-400">
                <span>Discount</span>
                <span>-${discount.toFixed(2)}</span>
              </div>

              <div className="border-t border-white/10 pt-4">
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span className="text-purple-400">
                    ${totalAmount.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => router.push("/checkout")}
              className="mt-7 w-full rounded-lg bg-purple-600 px-5 py-3 font-semibold text-white transition hover:bg-purple-700"
            >
              Proceed to Checkout
            </button>
          </section>
        </div>
      </div>
    </main>
  );
}
