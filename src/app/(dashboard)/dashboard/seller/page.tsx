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
} from "lucide-react";

type Stat = {
  title: string;
  value: string | number | null;
  description: string;
  icon: LucideIcon;
};

const stats: Stat[] = [
  {
    title: "Total Products",
    value: null,
    description: "All submitted products",
    icon: Package,
  },
  {
    title: "Approved Products",
    value: null,
    description: "Available for sale",
    icon: CheckCircle,
  },
  {
    title: "Pending Products",
    value: null,
    description: "Waiting for approval",
    icon: Clock,
  },
  {
    title: "Rejected Products",
    value: null,
    description: "Need your attention",
    icon: XCircle,
  },
  {
    title: "Total Sales",
    value: null,
    description: "Units sold across products",
    icon: ShoppingBag,
  },
  {
    title: "Estimated Earnings",
    value: null,
    description: "Net earnings after 10% commission",
    icon: Wallet,
  },
  {
    title: "Average Rating",
    value: null,
    description: "Across all your products",
    icon: Star,
  },
];

const chartCards = [
  {
    title: "Monthly Sales",
    description: "Units sold over the last 12 months",
    icon: TrendingUp,
  },
  {
    title: "Monthly Earnings",
    description: "Estimated net earnings over the last 12 months",
    icon: ChartNoAxesCombined,
  },
];

type BestSeller = {
  _id: string;
  name: string;
  category: string;
  sales: number;
  revenue: number;
};

// Will be populated from seller product and order data later.
const bestSellingProducts: BestSeller[] = [];

export default function SellerDashboardPage() {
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

      {/* Statistics */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold">Product & Sales Statistics</h2>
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
                  {stat.value ?? "—"}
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
          {chartCards.map((chart) => {
            const Icon = chart.icon;

            return (
              <div
                key={chart.title}
                className="flex min-h-[280px] flex-col rounded-2xl border border-white/[0.08] bg-[#151522] p-5 sm:p-6"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2D1B69]">
                    <Icon size={19} className="text-[#C4B5FD]" />
                  </div>

                  <div>
                    <h3 className="font-semibold">{chart.title}</h3>
                    <p className="mt-1 text-xs text-[#71717A]">
                      {chart.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-1 flex-col items-center justify-center text-center">
                  <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#211A35]">
                    <Icon size={25} className="text-[#8B5CF6]" />
                  </div>

                  <p className="text-sm font-medium text-[#D4D4DC]">
                    No sales data yet
                  </p>

                  <p className="mt-1 max-w-xs text-xs text-[#71717A]">
                    {chart.title === "Monthly Sales"
                      ? "Monthly sales will appear here once your products start selling."
                      : "Your earnings history will appear here after your first sale."}
                  </p>
                </div>
              </div>
            );
          })}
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
                Once buyers start purchasing your products, your best-selling
                items will appear here.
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
    </div>
  );
}
