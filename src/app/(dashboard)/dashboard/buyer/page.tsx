
import Link from "next/link";
import {
  ShoppingBag,
  Wallet,
  Download,
  Star,
  ArrowUpRight,
  Clock,
  Package,
  FileDown,
} from "lucide-react";

const stats = [
  {
    title: "Total Purchases",
    value: "—",
    description: "Your completed purchases",
    icon: ShoppingBag,
  },
  {
    title: "Total Spent",
    value: "—",
    description: "Your total spending",
    icon: Wallet,
  },
  {
    title: "Downloadable Products",
    value: "—",
    description: "Products available to download",
    icon: Download,
  },
  {
    title: "Total Reviews",
    value: "—",
    description: "Reviews you've submitted",
    icon: Star,
  },
];

export default function BuyerDashboardPage() {
  return (
    <div className="space-y-8 p-4 sm:p-6 lg:p-8">
      {/* Page Heading */}
      <div>
        <p className="mb-2 text-sm font-medium text-[#A78BFA]">
          BUYER OVERVIEW
        </p>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">
          Dashboard Overview
        </h1>
        <p className="mt-2 text-sm text-gray-400">
          Track your purchases, downloads, and reviews in one place.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-[#29293B] bg-[#151522] p-5 transition hover:border-[#8B5CF6]/50"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-400">{stat.title}</p>
                <div className="rounded-lg bg-[#8B5CF6]/15 p-2.5">
                  <Icon size={20} className="text-[#C4B5FD]" />
                </div>
              </div>

              <h2 className="mt-5 text-3xl font-bold text-white">
                {stat.value}
              </h2>

              <p className="mt-2 text-xs text-gray-500">
                {stat.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Dashboard Sections */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        {/* Recent Purchases */}
        <section className="overflow-hidden rounded-xl border border-[#29293B] bg-[#151522]">
          <div className="flex items-center justify-between border-b border-[#29293B] p-5">
            <div>
              <h2 className="font-semibold text-white">
                Recent Purchases
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Your latest purchased products
              </p>
            </div>

            <Link
              href="/buyer/orders"
              className="flex items-center gap-1 text-xs font-medium text-[#C4B5FD] transition hover:text-white"
            >
              View All
              <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="flex min-h-[250px] flex-col items-center justify-center px-5 py-10 text-center">
            <div className="mb-4 rounded-full bg-[#8B5CF6]/10 p-4">
              <Package size={28} className="text-[#A78BFA]" />
            </div>

            <h3 className="font-medium text-white">
              No purchases yet
            </h3>

            <p className="mt-2 max-w-xs text-sm leading-6 text-gray-500">
              Products you purchase will appear here. Start exploring
              and find something you love.
            </p>

            <Link
              href="/explore"
              className="mt-5 rounded-lg bg-[#8B5CF6] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#7C3AED]"
            >
              Explore Products
            </Link>
          </div>
        </section>

        {/* Recently Accessed Downloads */}
        <section className="overflow-hidden rounded-xl border border-[#29293B] bg-[#151522]">
          <div className="flex items-center justify-between border-b border-[#29293B] p-5">
            <div>
              <h2 className="font-semibold text-white">
                Recent Downloads
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Your recently accessed products
              </p>
            </div>

            <Link
              href="/buyer/downloads"
              className="flex items-center gap-1 text-xs font-medium text-[#C4B5FD] transition hover:text-white"
            >
              View All
              <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="flex min-h-[250px] flex-col items-center justify-center px-5 py-10 text-center">
            <div className="mb-4 rounded-full bg-[#8B5CF6]/10 p-4">
              <FileDown size={28} className="text-[#A78BFA]" />
            </div>

            <h3 className="font-medium text-white">
              No downloads yet
            </h3>

            <p className="mt-2 max-w-xs text-sm leading-6 text-gray-500">
              Your purchased and accessed downloadable products
              will appear here.
            </p>

            <Link
              href="/buyer/downloads"
              className="mt-5 rounded-lg border border-[#8B5CF6]/50 px-5 py-2.5 text-sm font-medium text-[#C4B5FD] transition hover:bg-[#8B5CF6]/10"
            >
              My Downloads
            </Link>
          </div>
        </section>
      </div>

      {/* Activity Information */}
      <div className="rounded-xl border border-[#29293B] bg-[#151522] p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-[#8B5CF6]/15 p-2.5">
            <Clock size={20} className="text-[#C4B5FD]" />
          </div>

          <div>
            <h2 className="font-semibold text-white">
              Your Activity
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Your recent activity will be displayed here.
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-lg border border-dashed border-[#38304D] p-6 text-center">
          <p className="text-sm text-gray-500">
            Your activity history will appear here once you start
            using PixelMart.
          </p>
        </div>
      </div>
    </div>
  );
}
