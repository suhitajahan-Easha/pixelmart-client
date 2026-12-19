"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  Package,
  CheckCircle,
  Clock,
  XCircle,
  ShoppingBag,
  Wallet,
  Star,
  TrendingUp,
  ChartNoAxesCombined,
  Trophy,
  PackagePlus,
  ArrowUpRight,
  Loader2,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { authClient } from "@/lib/auth-client";
import {
  getSellerOverview,
  type SellerOverview,
} from "@/services/order.service";

type Stat = {
  title: string;
  value: string | number;
  description: string;
  icon: LucideIcon;
};

export default function SellerDashboardPage() {
  const { data: session, isPending: isSessionPending } =
    authClient.useSession();
  const [overview, setOverview] = useState<SellerOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const sellerId = session?.user?.id;
    if (!sellerId) {
      if (!isSessionPending) setLoading(false);
      return;
    }

    let isMounted = true;

    const loadOverview = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getSellerOverview(sellerId);
        if (isMounted) setOverview(data);
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load seller dashboard statistics"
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
      title: "Total Products",
      value: overview ? overview.stats.totalProducts : "—",
      description: "All submitted products",
      icon: Package,
    },
    {
      title: "Approved Products",
      value: overview ? overview.stats.approvedProducts : "—",
      description: "Available for sale",
      icon: CheckCircle,
    },
    {
      title: "Pending Products",
      value: overview ? overview.stats.pendingProducts : "—",
      description: "Waiting for approval",
      icon: Clock,
    },
    {
      title: "Rejected Products",
      value: overview ? overview.stats.rejectedProducts : "—",
      description: "Need your attention",
      icon: XCircle,
    },
    {
      title: "Total Sales",
      value: overview ? overview.stats.totalSales : "—",
      description: "Units sold across products",
      icon: ShoppingBag,
    },
    {
      title: "Estimated Earnings",
      value: overview
        ? `$${overview.stats.estimatedEarnings.toFixed(2)}`
        : "—",
      description: "Net earnings after 10% commission",
      icon: Wallet,
    },
    {
      title: "Average Rating",
      value: overview
        ? overview.stats.averageRating > 0
          ? overview.stats.averageRating.toFixed(1)
          : "No ratings"
        : "—",
      description: "Across all your products",
      icon: Star,
    },
  ];

  const monthlyStats = overview?.monthlyStats ?? [];
  const bestSellingProducts = overview?.bestSellingProducts ?? [];

  return (
    <div className="min-h-screen space-y-8 bg-[#0B0B12] p-4 text-white sm:p-6 lg:p-8">
      {/* Page Heading */}
      <div>
        <p className="mb-2 text-sm font-medium text-[#A78BFA]">
          SELLER OVERVIEW
        </p>

        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Dashboard Overview
        </h1>

        <p className="mt-2 text-sm text-[#A1A1AA]">
          Track your products, sales, and earnings in one place.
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
          <section>
            <div className="mb-4">
              <h2 className="text-lg font-semibold">
                Product & Sales Statistics
              </h2>
              <p className="mt-1 text-sm text-[#71717A]">
                A quick summary of your store performance
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.title}
                    className="rounded-2xl border border-white/[0.08] bg-[#151522] p-5 transition hover:border-[#8B5CF6]/40"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-medium text-[#A1A1AA]">
                        {stat.title}
                      </p>

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2D1B69]">
                        <Icon size={19} className="text-[#C4B5FD]" />
                      </div>
                    </div>

                    <h3 className="mt-5 text-3xl font-bold tracking-tight">
                      {stat.value}
                    </h3>

                    <p className="mt-2 text-xs text-[#71717A]">
                      {stat.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Analytics Charts */}
          <section>
            <div className="mb-4">
              <h2 className="text-lg font-semibold">Analytics & Reports</h2>
              <p className="mt-1 text-sm text-[#71717A]">
                Monthly sales and earnings performance
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
              {/* Monthly Sales Chart */}
              <div className="flex min-h-[280px] flex-col rounded-2xl border border-white/[0.08] bg-[#151522] p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2D1B69]">
                    <TrendingUp size={19} className="text-[#C4B5FD]" />
                  </div>

                  <div>
                    <h3 className="font-semibold">Monthly Sales</h3>
                    <p className="mt-1 text-xs text-[#71717A]">
                      Units sold over the last 12 months
                    </p>
                  </div>
                </div>

                {monthlyStats.length === 0 ? (
                  <div className="flex flex-1 flex-col items-center justify-center text-center">
                    <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#211A35]">
                      <TrendingUp size={25} className="text-[#8B5CF6]" />
                    </div>
                    <p className="text-sm font-medium text-[#D4D4DC]">
                      No sales data yet
                    </p>
                    <p className="mt-1 max-w-xs text-xs text-[#71717A]">
                      Monthly sales will appear here once your products start
                      selling.
                    </p>
                  </div>
                ) : (
                  <div className="mt-6 h-56 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={monthlyStats}
                        margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
                      >
                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke="rgba(255,255,255,0.08)"
                          vertical={false}
                        />
                        <XAxis
                          dataKey="label"
                          stroke="#71717A"
                          fontSize={12}
                          tickLine={false}
                          axisLine={false}
                        />
                        <YAxis
                          stroke="#71717A"
                          fontSize={12}
                          allowDecimals={false}
                          tickLine={false}
                          axisLine={false}
                        />
                        <Tooltip
                          cursor={{ fill: "rgba(139, 92, 246, 0.08)" }}
                          contentStyle={{
                            backgroundColor: "#0B0B12",
                            borderColor: "rgba(255,255,255,0.12)",
                            borderRadius: "10px",
                            color: "#FFFFFF",
                            fontSize: "12px",
                          }}
                        />
                        <Bar
                          dataKey="sales"
                          name="Units Sold"
                          fill="#8B5CF6"
                          radius={[6, 6, 0, 0]}
                          maxBarSize={44}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>

              {/* Monthly Earnings Chart */}
              <div className="flex min-h-[280px] flex-col rounded-2xl border border-white/[0.08] bg-[#151522] p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2D1B69]">
                    <ChartNoAxesCombined
                      size={19}
                      className="text-[#C4B5FD]"
                    />
                  </div>

                  <div>
                    <h3 className="font-semibold">Monthly Earnings</h3>
                    <p className="mt-1 text-xs text-[#71717A]">
                      Estimated net earnings over the last 12 months
                    </p>
                  </div>
                </div>

                {monthlyStats.length === 0 ? (
                  <div className="flex flex-1 flex-col items-center justify-center text-center">
                    <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#211A35]">
                      <ChartNoAxesCombined
                        size={25}
                        className="text-[#8B5CF6]"
                      />
                    </div>
                    <p className="text-sm font-medium text-[#D4D4DC]">
                      No sales data yet
                    </p>
                    <p className="mt-1 max-w-xs text-xs text-[#71717A]">
                      Your earnings history will appear here after your first
                      sale.
                    </p>
                  </div>
                ) : (
                  <div className="mt-6 h-56 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={monthlyStats}
                        margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
                      >
                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke="rgba(255,255,255,0.08)"
                          vertical={false}
                        />
                        <XAxis
                          dataKey="label"
                          stroke="#71717A"
                          fontSize={12}
                          tickLine={false}
                          axisLine={false}
                        />
                        <YAxis
                          stroke="#71717A"
                          fontSize={12}
                          tickFormatter={(value) => `$${value}`}
                          tickLine={false}
                          axisLine={false}
                        />
                        <Tooltip
                          cursor={{ fill: "rgba(52, 211, 153, 0.08)" }}
                          formatter={(value) => [
                            `$${Number(value ?? 0).toFixed(2)}`,
                            "Net Earnings",
                          ]}
                          contentStyle={{
                            backgroundColor: "#0B0B12",
                            borderColor: "rgba(255,255,255,0.12)",
                            borderRadius: "10px",
                            color: "#FFFFFF",
                            fontSize: "12px",
                          }}
                        />
                        <Bar
                          dataKey="earnings"
                          name="Net Earnings"
                          fill="#10B981"
                          radius={[6, 6, 0, 0]}
                          maxBarSize={44}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Best-Selling Products */}
          <section>
            <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#151522]">
              <div className="flex flex-col justify-between gap-3 border-b border-white/[0.08] p-5 sm:flex-row sm:items-center sm:p-6">
                <div>
                  <h2 className="font-semibold text-white">
                    Best-Selling Products
                  </h2>
                  <p className="mt-1 text-xs text-[#71717A]">
                    Your top performing products by total sales
                  </p>
                </div>

                <Link
                  href="/dashboard/seller/products"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#C4B5FD] transition hover:text-white"
                >
                  View All Products
                  <ArrowUpRight size={14} />
                </Link>
              </div>

              {bestSellingProducts.length === 0 ? (
                <div className="flex flex-col items-center justify-center px-5 py-14 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#211A35]">
                    <Trophy size={25} className="text-[#8B5CF6]" />
                  </div>

                  <h3 className="mt-4 font-medium text-white">
                    No best sellers yet
                  </h3>

                  <p className="mt-2 max-w-sm text-sm leading-6 text-[#71717A]">
                    Once buyers start purchasing your products, your
                    best-selling items will appear here.
                  </p>

                  <Link
                    href="/dashboard/seller/products/add"
                    className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#8B5CF6] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#7C3AED]"
                  >
                    <PackagePlus size={17} />
                    Add New Product
                  </Link>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] text-left text-sm">
                    <thead className="bg-[#0B0B12] text-xs uppercase tracking-wider text-[#71717A]">
                      <tr>
                        <th className="px-5 py-4 font-medium">Product</th>
                        <th className="px-5 py-4 font-medium">Category</th>
                        <th className="px-5 py-4 font-medium">Sales</th>
                        <th className="px-5 py-4 font-medium">Revenue</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-white/[0.06]">
                      {bestSellingProducts.map((product) => (
                        <tr
                          key={product._id}
                          className="transition hover:bg-white/[0.02]"
                        >
                          <td className="px-5 py-4 font-medium text-white">
                            {product.name}
                          </td>
                          <td className="px-5 py-4 text-[#A1A1AA]">
                            {product.category}
                          </td>
                          <td className="px-5 py-4 text-[#A1A1AA]">
                            {product.sales}
                          </td>
                          <td className="px-5 py-4 font-semibold text-white">
                            ${product.revenue.toFixed(2)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
