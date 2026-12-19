"use client";

import { useEffect, useState } from "react";
import {
  Users,
  Store,
  UserRound,
  Package,
  Clock,
  ShoppingBag,
  DollarSign,
  TrendingUp,
  ChartNoAxesCombined,
  ChartPie,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { apiFetch } from "@/lib/api";

interface DashboardStatistics {
  users: {
    totalUsers: number;
    totalSellers: number;
    totalBuyers: number;
  };
  products: {
    totalProducts: number;
    pendingProducts: number;
    approvedProducts: number;
    rejectedProducts: number;
    archivedProducts: number;
  };
  orders: {
    totalOrders: number;
    verifiedGrossRevenue: number;
  };
  charts: {
    monthlySalesAndRevenue: {
      label: string;
      sales: number;
      revenue: number;
    }[];
    userRegistrations: {
      label: string;
      users: number;
    }[];
    categoryDistribution: {
      category: string;
      count: number;
    }[];
  };
}

const CATEGORY_COLORS = [
  "#8B5CF6",
  "#10B981",
  "#3B82F6",
  "#F59E0B",
  "#EC4899",
  "#06B6D4",
  "#A78BFA",
  "#34D399",
  "#60A5FA",
  "#FBBF24",
];

const tooltipStyle = {
  backgroundColor: "#0B0B12",
  borderColor: "rgba(255,255,255,0.12)",
  borderRadius: "10px",
  color: "#FFFFFF",
  fontSize: "12px",
};

export default function AdminDashboardPage() {
  const [statistics, setStatistics] =
    useState<DashboardStatistics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStatistics = async () => {
      try {
        const response = await apiFetch<DashboardStatistics>(
          "/admin/dashboard/statistics"
        );

        setStatistics(response.data);
      } catch (error) {
        console.error("Failed to fetch dashboard statistics:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStatistics();
  }, []);

  const stats = [
    {
      title: "Total Users",
      value: statistics?.users.totalUsers,
      description: "All registered accounts",
      icon: Users,
    },
    {
      title: "Total Sellers",
      value: statistics?.users.totalSellers,
      description: "Registered seller accounts",
      icon: Store,
    },
    {
      title: "Total Buyers",
      value: statistics?.users.totalBuyers,
      description: "Registered buyer accounts",
      icon: UserRound,
    },
    {
      title: "Total Products",
      value: statistics?.products.totalProducts,
      description: "All submitted products",
      icon: Package,
    },
    {
      title: "Pending Approvals",
      value: statistics?.products.pendingProducts,
      description: "Awaiting admin review",
      icon: Clock,
    },
    {
      title: "Total Orders",
      value: statistics?.orders?.totalOrders,
      description: "All marketplace orders",
      icon: ShoppingBag,
    },
    {
      title: "Verified Gross Revenue",
      value: statistics?.orders
        ? `$${statistics.orders.verifiedGrossRevenue.toFixed(2)}`
        : undefined,
      description: "From verified payments",
      icon: DollarSign,
    },
  ];

  const monthlyOrders = statistics?.charts?.monthlySalesAndRevenue ?? [];
  const userRegistrations = statistics?.charts?.userRegistrations ?? [];
  const categoryDistribution = statistics?.charts?.categoryDistribution ?? [];

  return (
    <div className="min-h-screen space-y-8 bg-[#0B0B12] p-4 text-white sm:p-6 lg:p-8">
      {/* Page Heading */}
      <div>
        <p className="mb-2 text-sm font-medium text-[#A78BFA]">
          ADMIN PANEL
        </p>

        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Dashboard Overview
        </h1>

        <p className="mt-2 text-sm text-[#A1A1AA]">
          Monitor your marketplace performance and activities.
        </p>
      </div>

      {/* Statistics */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold">Platform Statistics</h2>
          <p className="mt-1 text-sm text-[#71717A]">
            Overview of your marketplace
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
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-[#A1A1AA]">
                    {stat.title}
                  </p>

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2D1B69]">
                    <Icon size={19} className="text-[#C4B5FD]" />
                  </div>
                </div>

                <h3 className="mt-5 text-3xl font-bold tracking-tight">
                  {loading ? "..." : stat.value ?? "—"}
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
            Marketplace performance and growth insights
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          {/* Monthly Sales */}
          <div className="flex min-h-[300px] flex-col rounded-2xl border border-white/[0.08] bg-[#151522] p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2D1B69]">
                <TrendingUp size={19} className="text-[#C4B5FD]" />
              </div>
              <div>
                <h3 className="font-semibold">Monthly Sales</h3>
                <p className="mt-1 text-xs text-[#71717A]">
                  Paid order volume over the last 12 months
                </p>
              </div>
            </div>

            {monthlyOrders.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center text-center">
                <p className="text-sm font-medium text-[#D4D4DC]">
                  {loading ? "Loading chart..." : "No sales data available"}
                </p>
              </div>
            ) : (
              <div className="mt-6 h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={monthlyOrders}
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
                      contentStyle={tooltipStyle}
                    />
                    <Bar
                      dataKey="sales"
                      name="Orders"
                      fill="#8B5CF6"
                      radius={[6, 6, 0, 0]}
                      maxBarSize={44}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* Monthly Revenue */}
          <div className="flex min-h-[300px] flex-col rounded-2xl border border-white/[0.08] bg-[#151522] p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2D1B69]">
                <ChartNoAxesCombined size={19} className="text-[#C4B5FD]" />
              </div>
              <div>
                <h3 className="font-semibold">Monthly Revenue</h3>
                <p className="mt-1 text-xs text-[#71717A]">
                  Verified revenue over the last 12 months
                </p>
              </div>
            </div>

            {monthlyOrders.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center text-center">
                <p className="text-sm font-medium text-[#D4D4DC]">
                  {loading ? "Loading chart..." : "No revenue data available"}
                </p>
              </div>
            ) : (
              <div className="mt-6 h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={monthlyOrders}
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
                      tickFormatter={(v) => `$${v}`}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip
                      cursor={{ fill: "rgba(16, 185, 129, 0.08)" }}
                      formatter={(value) => [
                        `$${Number(value ?? 0).toFixed(2)}`,
                        "Revenue",
                      ]}
                      contentStyle={tooltipStyle}
                    />
                    <Bar
                      dataKey="revenue"
                      name="Revenue"
                      fill="#10B981"
                      radius={[6, 6, 0, 0]}
                      maxBarSize={44}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* User Registrations */}
          <div className="flex min-h-[300px] flex-col rounded-2xl border border-white/[0.08] bg-[#151522] p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2D1B69]">
                <Users size={19} className="text-[#C4B5FD]" />
              </div>
              <div>
                <h3 className="font-semibold">User Registrations</h3>
                <p className="mt-1 text-xs text-[#71717A]">
                  New user registrations over time
                </p>
              </div>
            </div>

            {userRegistrations.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center text-center">
                <p className="text-sm font-medium text-[#D4D4DC]">
                  {loading ? "Loading chart..." : "No registration data available"}
                </p>
              </div>
            ) : (
              <div className="mt-6 h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={userRegistrations}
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
                      cursor={{ fill: "rgba(59, 130, 246, 0.08)" }}
                      contentStyle={tooltipStyle}
                    />
                    <Bar
                      dataKey="users"
                      name="New Users"
                      fill="#3B82F6"
                      radius={[6, 6, 0, 0]}
                      maxBarSize={44}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* Product Categories */}
          <div className="flex min-h-[300px] flex-col rounded-2xl border border-white/[0.08] bg-[#151522] p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2D1B69]">
                <ChartPie size={19} className="text-[#C4B5FD]" />
              </div>
              <div>
                <h3 className="font-semibold">Product Categories</h3>
                <p className="mt-1 text-xs text-[#71717A]">
                  Distribution of approved products
                </p>
              </div>
            </div>

            {categoryDistribution.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center text-center">
                <p className="text-sm font-medium text-[#D4D4DC]">
                  {loading ? "Loading chart..." : "No category data available"}
                </p>
              </div>
            ) : (
              <div className="mt-4 flex flex-1 flex-col items-center gap-4 sm:flex-row">
                <div className="h-52 w-full sm:w-1/2">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryDistribution}
                        dataKey="count"
                        nameKey="category"
                        cx="50%"
                        cy="50%"
                        innerRadius={45}
                        outerRadius={78}
                        paddingAngle={3}
                      >
                        {categoryDistribution.map((entry, idx) => (
                          <Cell
                            key={entry.category}
                            fill={CATEGORY_COLORS[idx % CATEGORY_COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={tooltipStyle} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="w-full space-y-2 sm:w-1/2">
                  {categoryDistribution.map((entry, idx) => (
                    <div
                      key={entry.category}
                      className="flex items-center justify-between text-xs"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{
                            backgroundColor:
                              CATEGORY_COLORS[idx % CATEGORY_COLORS.length],
                          }}
                        />
                        <span className="truncate text-[#D4D4DC]">
                          {entry.category}
                        </span>
                      </div>
                      <span className="ml-2 shrink-0 font-semibold text-white">
                        {entry.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
