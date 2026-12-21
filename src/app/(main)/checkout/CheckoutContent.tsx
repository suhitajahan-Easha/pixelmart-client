
"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { createCheckoutSession } from "@/services/payment.service";
import {
  getPublicProductById,
  PublicProduct,
} from "@/services/product.service";
import { createOrder } from "@/services/order.service";
import { clearCart, getCart } from "@/lib/cart";
import Link from "next/link";

export default function CheckoutPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const productId = searchParams.get("productId");

  const { data: session, isPending } = useSession();

  const [products, setProducts] = useState<PublicProduct[]>([]);
  const [productLoading, setProductLoading] = useState(true);
  const [productError, setProductError] = useState("");
  const [isCreatingOrder, setIsCreatingOrder] = useState(false);
  const [orderCreated, setOrderCreated] = useState(false);
  const [orderError, setOrderError] = useState("");

  // Check buyer access
  useEffect(() => {
    if (isPending) return;

    if (!session?.user) {
      router.replace(
        `/login?callbackURL=${encodeURIComponent(
          `/checkout${productId ? `?productId=${productId}` : ""}`
        )}`
      );
      return;
    }

    if (
  session.user.role !== "buyer" ||
  session.user.status === "blocked"
) {
  router.replace("/unauthorized");
}
  }, [session, isPending, router, productId]);

  // Fetch selected product (Buy Now) or cart items
  useEffect(() => {
    if (isPending || !session?.user || session.user.role !== "buyer") {
      return;
    }

    const fetchProducts = async () => {
      try {
        setProductLoading(true);
        setProductError("");

        if (productId) {
          const data = await getPublicProductById(productId);
          setProducts([data]);
          return;
        }

        const cart = getCart(session.user.id);
        const productIds = Array.from(
          new Set(cart.map((item) => item.productId))
        );

        if (productIds.length === 0) {
          setProducts([]);
          setProductError("Your cart is empty.");
          return;
        }

        const results = await Promise.allSettled(
          productIds.map((id) => getPublicProductById(id))
        );

        const available = results
          .filter(
            (result): result is PromiseFulfilledResult<PublicProduct> =>
              result.status === "fulfilled"
          )
          .map((result) => result.value);

        if (available.length === 0) {
          setProducts([]);
          setProductError(
            "None of the products in your cart are available."
          );
          return;
        }

        setProducts(available);
      } catch (error) {
        setProductError(
          error instanceof Error ? error.message : "Failed to load product"
        );
      } finally {
        setProductLoading(false);
      }
    };

    fetchProducts();
  }, [productId, isPending, session]);

  // Create order
  const handleCreateOrder = async () => {
  if (!session?.user || products.length === 0) return;

  try {
    setIsCreatingOrder(true);
    setOrderError("");

    // Create order in MongoDB
    const order = await createOrder({
      buyerId: session.user.id,
      items: products.map((item) => ({
        productId: item._id,
        quantity: 1,
      })),
    });

    // Create Stripe Checkout Session
    const checkout = await createCheckoutSession({
      orderId: order._id,
      buyerId: session.user.id,
    });

    // Cart checkout: clear the cart once the order and payment session exist
    if (!productId) {
      clearCart(session.user.id);
      window.dispatchEvent(new Event("pixelmart-cart-updated"));
    }

    // Redirect to Stripe
    window.location.href = checkout.checkoutUrl;
  } catch (error) {
    setOrderError(
      error instanceof Error ? error.message : "Failed to create order"
    );
    setIsCreatingOrder(false);
  }
};
  // Access checking
  if (isPending || !session?.user || session.user.role !== "buyer") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0B0B12] text-gray-400">
        Checking access...
      </div>
    );
  }

  if (productLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0B0B12] text-gray-400">
        Loading checkout...
      </div>
    );
  }

  if (productError || products.length === 0) {
    return (
      <main className="min-h-screen bg-[#0B0B12] px-5 py-20 text-center">
        <p className="text-red-400">
          {productError || "Product not found"}
        </p>

        <Link
          href="/explore-product"
          className="mt-4 inline-block text-purple-400 hover:text-purple-300"
        >
          Back to Explore Products
        </Link>
      </main>
    );
  }

  const subtotal = products.reduce(
    (total, item) => total + item.regularPrice,
    0
  );
  const discount = products.reduce((total, item) => {
    const hasDiscount =
      item.discountPrice != null &&
      item.discountPrice < item.regularPrice;
    return (
      total +
      (hasDiscount ? item.regularPrice - item.discountPrice! : 0)
    );
  }, 0);
  const totalAmount = subtotal - discount;

  return (
    <main className="min-h-screen bg-[#0B0B12] px-5 py-12 text-white">
      <div className="mx-auto max-w-7xl">
        <Link
          href={productId ? `/explore-product/${productId}` : "/cart"}
          className="text-sm text-gray-400 transition hover:text-purple-400"
        >
          {productId ? "← Back to Product" : "← Back to Cart"}
        </Link>

        <h1 className="mt-6 text-3xl font-bold">Checkout</h1>

        <p className="mt-2 text-gray-400">
          Review your order before placing it.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Product Details */}
          <section className="space-y-5 rounded-xl border border-white/10 bg-[#151522] p-6 lg:col-span-2">
            <h2 className="text-xl font-semibold">
              Order Details ({products.length}{" "}
              {products.length === 1 ? "item" : "items"})
            </h2>

            {products.map((item, index) => (
              <div
                key={item._id}
                className={`flex flex-col gap-5 sm:flex-row ${
                  index > 0 ? "border-t border-white/10 pt-5" : ""
                }`}
              >
                <img
                  src={item.thumbnail}
                  alt={item.name}
                  className="h-40 w-full rounded-lg object-cover sm:w-48"
                />

                <div>
                  <p className="text-sm text-purple-400">
                    {item.category}
                  </p>

                  <h3 className="mt-2 text-lg font-semibold">
                    {item.name}
                  </h3>

                  <p className="mt-2 text-sm text-gray-400">
                    {item.shortDescription}
                  </p>

                  <p className="mt-3 text-sm text-gray-500">
                    Sold by: {item.seller?.name || "Unknown Seller"}
                  </p>

                  <p className="mt-2 text-sm font-semibold text-purple-400">
                    $
                    {(item.discountPrice != null &&
                    item.discountPrice < item.regularPrice
                      ? item.discountPrice
                      : item.regularPrice
                    ).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}

            <div className="border-t border-white/10 pt-5">
              <p className="text-sm text-gray-400">Quantity: 1 each</p>
            </div>
          </section>

          {/* Order Summary */}
          <section className="h-fit rounded-xl border border-white/10 bg-[#151522] p-6">
            <h2 className="text-xl font-semibold">Order Summary</h2>

            <div className="mt-6 space-y-4">
              <div className="flex justify-between text-sm text-gray-400">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-sm text-green-400">
                <span>Discount</span>
                <span>-${discount.toFixed(2)}</span>
              </div>

              <div className="border-t border-white/10 pt-4">
                <div className="flex justify-between font-semibold">
                  <span>Final Amount</span>
                  <span className="text-purple-400">
                    ${totalAmount.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {orderError && (
              <p className="mt-4 text-sm text-red-400">{orderError}</p>
            )}

            {orderCreated && (
              <p className="mt-4 text-sm text-green-400">
                Order created successfully! Payment is still pending.
              </p>
            )}

            <button
              onClick={handleCreateOrder}
              disabled={isCreatingOrder || orderCreated}
              className="mt-7 w-full rounded-lg bg-purple-600 px-5 py-3 font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isCreatingOrder
                ? "Creating Order..."
                : orderCreated
                  ? "Order Created"
                  : "Place Order"}
            </button>

            <p className="mt-3 text-center text-xs text-gray-500">
              {orderCreated
                ? "Continue to payment integration next."
                : "Your order will be created with pending payment status."}
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
