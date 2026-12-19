"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ShoppingBag,
  Wallet,
  Download,
  Star,
  ArrowUpRight,
  Clock,
  Package,
  FileDown,
  Loader2,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import {
  getBuyerOverview,
  type BuyerOverview,
} from "@/services/order.service";

type Stat = {
  title: string;
  value: string | number;
  description: string;
  icon: LucideIcon;
};

const formatDate = (dateString: string) =>
  new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

export default function BuyerDashboardPage() {
  const { data: session, isPending: isSessionPending } =
    authClient.useSession();
  const [overview, setOverview] = useState<BuyerOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const buyerId = session?.user?.id;
    if (!buyerId) {
      if (!isSessionPending) setLoading(false);
      return;
    }

    let isMounted = true;

    const loadOverview = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getBuyerOverview(buyerId);
        if (isMounted) setOverview(data);
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load buyer dashboard statistics"
          );
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    void loadOverview();
    return () => {
      isMounted = false;
    };
  }, [session?.user?.id, isSessionPending]);

  const stats: Stat[] = [
    {
      title: "Total Purchases",
      value: overview ? overview.stats.totalPurchases : "—",
      description: "Your completed purchases",
      icon: ShoppingBag,
    },
    {
      title: "Total Spent",
      value: overview ? `$${overview.stats.totalSpent.toFixed(2)}` : "—",
      description: "Your total spending",
      icon: Wallet,
    },
    {
      title: "Downloadable Products",
      value: overview ? overview.stats.downloadableProducts : "—",
      description: "Products available to download",
      icon: Download,
    },
    {
      title: "Total Reviews",
      value: overview ? overview.stats.totalReviews : "—",
      description: "Reviews you've submitted",
      icon: Star,
    },
  ];

  const recentPurchases = overview?.recentPurchases ?? [];
  const recentDownloads = overview?.recentDownloads ?? [];
  const recentReviews = overview?.recentReviews ?? [];

  const activityItems = [
    ...recentPurchases.map((order) => ({
      id: `order-${order._id}`,
      title: `Purchased ${order.items[0]?.productName ?? "digital asset"}${
        order.items.length > 1 ? ` +${order.items.length - 1} more` : ""
      }`,
      subtitle: `$${order.totalAmount.toFixed(2)} • ${order.orderStatus}`,
      date: order.createdAt,
      type: "purchase" as const,
    })),
    ...recentReviews.map((review) => ({
      id: `review-${review._id}`,
      title: `Submitted a ${review.rating}★ review`,
      subtitle: review.comment,
      date: review.createdAt,
      type: "review" as const,
    })),
  ]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 6);

  return (
    <div className="min-h-screen space-y-8 bg-[#0B0B12] p-4 text-white sm:p-6 lg:p-8">
      {/* Page Heading */}
      <div>
        <p className="mb-2 text-sm font-medium text-[#A78BFA]">
          BUYER OVERVIEW
        </p>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">
          Dashboard Overview
        </h1>
        <p className="mt-2 text-sm text-[#A1A1AA]">
          Track your purchases, downloads, and reviews in one place.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex min-h-60 items-center justify-center rounded-2xl border border-white/[0.08] bg-[#151522]">
          <Loader2 className="animate-spin text-[#8B5CF6]" size={32} />
        </div>
      ) : (
        <>
          {/* Statistics */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="rounded-xl border border-white/[0.08] bg-[#151522] p-5 transition hover:border-[#8B5CF6]/50"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-[#A1A1AA]">{stat.title}</p>
                    <div className="rounded-lg bg-[#2D1B69] p-2.5">
                      <Icon size={20} className="text-[#C4B5FD]" />
                    </div>
                  </div>

                  <h2 className="mt-5 text-3xl font-bold text-white">
                    {stat.value}
                  </h2>

                  <p className="mt-2 text-xs text-[#71717A]">
                    {stat.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Dashboard Sections */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            {/* Recent Purchases */}
            <section className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#151522]">
              <div className="flex items-center justify-between border-b border-white/[0.08] p-5">
                <div>
                  <h2 className="font-semibold text-white">
                    Recent Purchases
                  </h2>
                  <p className="mt-1 text-xs text-[#71717A]">
                    Your latest purchased products
                  </p>
                </div>

                <Link
                  href="/dashboard/buyer/purchases"
                  className="flex items-center gap-1 text-xs font-medium text-[#C4B5FD] transition hover:text-white"
                >
                  View All
                  <ArrowUpRight size={14} />
                </Link>
              </div>

              {recentPurchases.length === 0 ? (
                <div className="flex min-h-[250px] flex-col items-center justify-center px-5 py-10 text-center">
                  <div className="mb-4 rounded-full bg-[#211A35] p-4">
                    <Package size={28} className="text-[#A78BFA]" />
                  </div>

                  <h3 className="font-medium text-white">No purchases yet</h3>

                  <p className="mt-2 max-w-xs text-sm leading-6 text-[#71717A]">
                    Products you purchase will appear here. Start exploring and
                    find something you love.
                  </p>

                  <Link
                    href="/explore-product"
                    className="mt-5 rounded-lg bg-[#8B5CF6] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#7C3AED]"
                  >
                    Explore Products
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-white/[0.06]">
                  {recentPurchases.map((order) => {
                    const firstItem = order.items[0];
                    return (
                      <div
                        key={order._id}
                        className="flex items-center justify-between gap-3 p-4 transition hover:bg-white/[0.02]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          {firstItem?.thumbnail && (
                            <img
                              src={firstItem.thumbnail}
                              alt={firstItem.productName}
                              className="h-11 w-11 shrink-0 rounded-lg bg-[#0B0B12] object-cover"
                            />
                          )}
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-white">
                              {firstItem?.productName ?? "Order"}
                              {order.items.length > 1
                                ? ` +${order.items.length - 1}`
                                : ""}
                            </p>
                            <p className="text-xs text-[#71717A]">
                              {formatDate(order.createdAt)}
                            </p>
                          </div>
                        </div>

                        <div className="shrink-0 text-right">
                          <p className="text-sm font-semibold text-[#C4B5FD]">
                            ${order.totalAmount.toFixed(2)}
                          </p>
                          <p className="text-[11px] capitalize text-[#A1A1AA]">
                            {order.orderStatus}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Recently Accessed Downloads */}
            <section className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#151522]">
              <div className="flex items-center justify-between border-b border-white/[0.08] p-5">
                <div>
                  <h2 className="font-semibold text-white">Recent Downloads</h2>
                  <p className="mt-1 text-xs text-[#71717A]">
                    Your recently accessed products
                  </p>
                </div>

                <Link
                  href="/dashboard/buyer/purchases"
                  className="flex items-center gap-1 text-xs font-medium text-[#C4B5FD] transition hover:text-white"
                >
                  View All
                  <ArrowUpRight size={14} />
                </Link>
              </div>

              {recentDownloads.length === 0 ? (
                <div className="flex min-h-[250px] flex-col items-center justify-center px-5 py-10 text-center">
                  <div className="mb-4 rounded-full bg-[#211A35] p-4">
                    <FileDown size={28} className="text-[#A78BFA]" />
                  </div>

                  <h3 className="font-medium text-white">No downloads yet</h3>

                  <p className="mt-2 max-w-xs text-sm leading-6 text-[#71717A]">
                    Your purchased and accessed downloadable products will
                    appear here.
                  </p>

                  <Link
                    href="/dashboard/buyer/purchases"
                    className="mt-5 rounded-lg border border-[#8B5CF6]/50 px-5 py-2.5 text-sm font-medium text-[#C4B5FD] transition hover:bg-[#8B5CF6]/10"
                  >
                    My Purchases
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-white/[0.06]">
                  {recentDownloads.map((item) => (
                    <div
                      key={item._id}
                      className="flex items-center justify-between gap-3 p-4 transition hover:bg-white/[0.02]"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <img
                          src={item.thumbnail}
                          alt={item.productName}
                          className="h-11 w-11 shrink-0 rounded-lg bg-[#0B0B12] object-cover"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-white">
                            {item.productName}
                          </p>
                          <p className="text-xs text-[#71717A]">
                            Purchased {formatDate(item.lastPurchasedAt)}
                          </p>
                        </div>
                      </div>

                      <Link
                        href="/dashboard/buyer/purchases"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#8B5CF6]/15 px-3 py-1.5 text-xs font-medium text-[#C4B5FD] transition hover:bg-[#8B5CF6] hover:text-white"
                      >
                        <Download size={13} />
                        Download
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* Activity Information */}
          <div className="rounded-xl border border-white/[0.08] bg-[#151522] p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-[#2D1B69] p-2.5">
                <Clock size={20} className="text-[#C4B5FD]" />
              </div>

              <div>
                <h2 className="font-semibold text-white">Your Activity</h2>
                <p className="mt-1 text-xs text-[#71717A]">
                  Recent purchases and reviews from your account
                </p>
              </div>
            </div>

            {activityItems.length === 0 ? (
              <div className="mt-5 rounded-lg border border-dashed border-white/10 p-6 text-center">
                <p className="text-sm text-[#71717A]">
                  Your activity history will appear here once you start using
                  PixelMart.
                </p>
              </div>
            ) : (
              <div className="mt-5 divide-y divide-white/[0.06]">
                {activityItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-white">
                        {item.title}
                      </p>
                      <p className="truncate text-xs text-[#A1A1AA]">
                        {item.subtitle}
                      </p>
                    </div>
                    <span className="shrink-0 text-xs text-[#71717A]">
                      {formatDate(item.date)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
